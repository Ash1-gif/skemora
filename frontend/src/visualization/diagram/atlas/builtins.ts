/**
 * Built-in plugins. Each rule here used to be an `if` inside the layer builder; as plugins they can be
 * read, tested and overridden one at a time. Import this module once (buildAtlas.ts does) before
 * building an atlas.
 */
import { MASK, fmtNum } from './core'
import type { LayerCfg } from './layerConfig'
import {
  registerArchPlugin,
  registerFfn,
  registerMixer,
  registerProjector,
  registerTopology,
  registerVision,
} from './plugins'
import { buildProjector, buildVisionInput, buildVisionOutput } from './sections'
import { buildSoftmaxAttention } from './parts/attention'
import { buildDelta } from './parts/delta'
import { buildTokenMixer } from './parts/tokenMixer'
import { buildDenseFfn } from './parts/mlp'
import { parallelTopology, sequentialTopology } from './topologies'
import '../../../modular/blocks/mla/atlas3d'
import '../../../modular/blocks/moe/atlas3d'
import '../../../modular/blocks/vae/atlas3d'
import { getBlock3D } from '../../../modular/blocks/atlas3dRegistry'

/* ---------------------------------------------- arch plugins: config -> layer config refinements */

// Encoder-only models use full bidirectional self-attention instead of a causal mask.
registerArchPlugin({
  id: 'encoder-bidirectional',
  matches: spec => spec.modality === 'encoder_only',
  textLayer: cfg => ({ ...cfg, mask: MASK.none }),
})

// VLMs whose image tokens attend to each other bidirectionally (prefix mask), e.g. Gemma 3, PaliGemma.
registerArchPlugin({
  id: 'vlm-prefix-mask',
  matches: spec => spec.modality === 'vlm' && Boolean(spec.fusion?.image_token_bidirectional),
  textLayer: cfg => ({ ...cfg, mask: MASK.prefix, maskParam: Math.max(1, cfg.prefixLen || Math.floor(cfg.T / 2)) }),
})

// Sliding-window attention: every layer (Mistral) or only the layers marked sliding (Gemma 2/3, ModernBERT, ...).
registerArchPlugin({
  id: 'sliding-window',
  matches: spec => Boolean(spec.attention?.sliding_window),
  textLayer: (cfg, spec, layer) => {
    const lt = spec.layer_types?.[layer]
    if (lt && lt !== 'sliding_attention') return { ...cfg, slidingWindow: null, layerType: lt }
    const win = spec.attention!.sliding_window!
    if (spec.modality === 'encoder_only') {
      return { ...cfg, mask: MASK.windowed, maskParam: win, slidingWindow: win, layerType: lt ?? 'sliding_attention' }
    }
    if (cfg.mask === MASK.prefix) return { ...cfg, slidingWindow: win, layerType: lt ?? 'sliding_attention' }
    return { ...cfg, mask: MASK.sliding, maskParam: win, slidingWindow: win, layerType: lt ?? 'sliding_attention' }
  },
})

// Multi-head latent attention (DeepSeek V2/V3) owned by vertical block.mla (`modular/blocks/mla/atlas3d.ts`).
const mlaBlock3D = getBlock3D('block.mla')
if (mlaBlock3D?.adjustTextLayerCfg) {
  registerArchPlugin({
    id: 'mla',
    matches: spec => spec.attention?.kind === 'MLA' && Boolean(spec.attention.mla),
    textLayer: mlaBlock3D.adjustTextLayerCfg,
  })
}

// Parallel attention + MLP from one normalized input (Falcon, GPT-J, GPT-NeoX/Pythia, Phi-1/2, Cohere).
registerArchPlugin({
  id: 'parallel-block',
  matches: spec => spec.norm_mode === 'parallel',
  textLayer: cfg => ({ ...cfg, topology: 'parallel' }),
})

// Qwen2.5-VL style vision encoders: windowed attention except in the listed full-attention layers.
registerArchPlugin({
  id: 'windowed-vision-attention',
  matches: spec => spec.vision?.attention?.attention_mode === 'windowed_plus_full',
  visionLayer: (cfg, spec, layer) => {
    const va = spec.vision!.attention!
    if ((va.fullatt_block_indexes ?? []).includes(layer)) return cfg
    const ws = va.window_size ?? 0
    const ps = spec.vision!.patch_size ?? 0
    const windowTokens = ws > 0 && ps > 0 ? Math.round((ws / ps) ** 2) : 0
    return windowTokens > 0 ? { ...cfg, mask: MASK.windowed, maskParam: windowTokens } : cfg
  },
})

/* -------------------------------------------------------------------- mixers (token mixing) */

registerMixer({
  id: 'token-mixer',
  matches: () => true,
  label: () => 'token mixer',
  build: buildTokenMixer,
})

registerMixer({
  id: 'softmax-attention',
  matches: cfg => cfg.hasAttention && !cfg.mla,
  label: cfg => `self-attention, ${cfg.nh} heads`,
  build: buildSoftmaxAttention,
})

if (mlaBlock3D?.matchesMixer && mlaBlock3D.buildMixer3D && mlaBlock3D.labelMixer) {
  registerMixer({
    id: 'mla-attention',
    matches: mlaBlock3D.matchesMixer,
    label: mlaBlock3D.labelMixer,
    build: mlaBlock3D.buildMixer3D,
  })
}

registerMixer({
  id: 'gated-delta',
  matches: cfg => Boolean(cfg.delta),
  label: () => 'Gated DeltaNet',
  build: buildDelta,
})

/* ---------------------------------------------------------------------------- FFNs (per token) */

registerFfn({
  id: 'dense-mlp',
  matches: () => true,
  label: (cfg: LayerCfg) => (cfg.gated ? `${cfg.actName} gated MLP` : `${cfg.actName} MLP`),
  describe: cfg => ({
    title: cfg.gated ? `Gated MLP (${cfg.actName})` : `MLP (${cfg.actName})`,
    subtitle: `${fmtNum(cfg.H)} -> ${fmtNum(cfg.I)} -> ${fmtNum(cfg.H)}, applied to every token independently`,
  }),
  build: buildDenseFfn,
})

const moeBlock3D = getBlock3D('block.moe')
if (moeBlock3D?.matchesFfn && moeBlock3D.labelFfn && moeBlock3D.describeFfn && moeBlock3D.buildFfn3D) {
  registerFfn({
    id: 'mixture-of-experts',
    matches: moeBlock3D.matchesFfn,
    label: moeBlock3D.labelFfn,
    describe: moeBlock3D.describeFfn,
    build: moeBlock3D.buildFfn3D,
  })
}

/* ------------------------------------------------------------------------- block topologies */

registerTopology(sequentialTopology)
registerTopology(parallelTopology)

// ---- Built-in Vision & Projector plugins (default registered first so model-specific overrides win) ----

registerVision({
  id: 'default-vision',
  matches: () => true,
  buildInput: buildVisionInput,
  buildOutput: buildVisionOutput,
})

registerProjector({
  id: 'default-projector',
  matches: () => true,
  build: buildProjector,
})

registerProjector({
  id: 'gemma3-avg-pool-projector',
  matches: spec => spec.projector?.kind === 'gemma3_avg_pool_proj',
  build: buildProjector,
})
