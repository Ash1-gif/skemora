import { beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { clearApiCache } from '../../shared/api/api'
import {
  compileModelScene,
  computeVaeDownsampleFactor,
  createEvidenceFromFixtures,
  getBlockPlugin,
  listBlockPlugins,
  mlaBlock,
  moeBlock,
  preloadAllShowcases,
  preloadAllSubfamilies,
  preloadAtlasBuilder,
  runBlock2DForRole,
  runBlockNarration,
  vaeBlock,
  type ModelEvidence,
} from '../index'
import { getBlock3D, listBlocks3D } from '../blocks/atlas3dRegistry'
import type { DetailPreset, WorkspaceState } from '../../engine/semantic/types'

const DEFAULT_TOKENS = [
  { text: 'Explain', tokenId: 10 },
  { text: 'MLA', tokenId: 11 },
]

function makeWs(preset: DetailPreset, selectedLayer = 0): WorkspaceState {
  return {
    preset,
    expandedIds: new Set(),
    collapsedIds: new Set(),
    selectedLayer,
    selectedVisionLayer: 0,
    activeStage: 'all',
    selectedNodeId: null,
    focusedNodeId: null,
  }
}

function makeDeepSeekV3Evidence(): ModelEvidence {
  const wm: Record<string, string> = {
    'model.embed_tokens.weight': 's1',
    'model.norm.weight': 's3',
    'lm_head.weight': 's3',
  }
  for (let i = 0; i < 3; i++) {
    wm[`model.layers.${i}.self_attn.q_a_proj.weight`] = 's1'
    wm[`model.layers.${i}.self_attn.q_b_proj.weight`] = 's1'
    wm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's1'
    wm[`model.layers.${i}.self_attn.kv_b_proj.weight`] = 's1'
    wm[`model.layers.${i}.self_attn.o_proj.weight`] = 's1'
    wm[`model.layers.${i}.mlp.gate_proj.weight`] = 's1'
    wm[`model.layers.${i}.mlp.up_proj.weight`] = 's1'
    wm[`model.layers.${i}.mlp.down_proj.weight`] = 's1'
  }
  for (let i = 3; i < 6; i++) {
    wm[`model.layers.${i}.self_attn.q_a_proj.weight`] = 's2'
    wm[`model.layers.${i}.self_attn.q_b_proj.weight`] = 's2'
    wm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's2'
    wm[`model.layers.${i}.self_attn.kv_b_proj.weight`] = 's2'
    wm[`model.layers.${i}.self_attn.o_proj.weight`] = 's2'
    wm[`model.layers.${i}.mlp.gate.weight`] = 's2'
    wm[`model.layers.${i}.mlp.experts.0.gate_proj.weight`] = 's2'
    wm[`model.layers.${i}.mlp.experts.255.gate_proj.weight`] = 's2'
    wm[`model.layers.${i}.mlp.shared_experts.gate_proj.weight`] = 's2'
  }
  return createEvidenceFromFixtures({
    repoId: 'deepseek-ai/DeepSeek-V3',
    rawConfig: {
      model_type: 'deepseek_v3',
      architectures: ['DeepseekV3ForCausalLM'],
      hidden_size: 7168,
      num_hidden_layers: 6,
      num_attention_heads: 128,
      num_key_value_heads: 128,
      kv_lora_rank: 512,
      q_lora_rank: 1536,
      qk_nope_head_dim: 128,
      qk_rope_head_dim: 64,
      v_head_dim: 128,
      n_routed_experts: 256,
      num_experts_per_tok: 8,
      n_shared_experts: 1,
      first_k_dense_replace: 3,
      intermediate_size: 18432,
      moe_intermediate_size: 2048,
      vocab_size: 129280,
    },
    weightMap: wm,
  })
}

describe('Step 3: Vertical BlockPlugin PoC (MLA, MoE & VAE)', () => {
  beforeAll(async () => {
    await preloadAtlasBuilder()
    await preloadAllSubfamilies()
    await preloadAllShowcases()
  })

  beforeEach(() => {
    clearApiCache()
  })

  it('registers all 3 PoC vertical blocks with strict metadata and 3D siblings', () => {
    const plugins = listBlockPlugins()
    expect(plugins.map(p => p.id)).toEqual(expect.arrayContaining(['block.mla', 'block.moe', 'block.vae']))
    expect(getBlockPlugin('block.mla')?.role).toBe('attention')
    expect(getBlockPlugin('block.moe')?.role).toBe('ffn')
    expect(getBlockPlugin('block.vae')?.role).toBe('codec')

    const atlas3dIds = listBlocks3D().map(b => b.blockId)
    expect(atlas3dIds).toEqual(expect.arrayContaining(['block.mla', 'block.moe', 'block.vae']))
    expect(getBlock3D('block.mla')?.ownedFlowIds).toContain('mla_latent_proj')
    expect(getBlock3D('block.moe')?.ownedFlowIds).toContain('moe_router')
    expect(getBlock3D('block.vae')?.ownedFlowIds).toContain('flow_vae_enc')
  })

  it('detects DeepSeek-V3 MLA + layer-conditional MoE (null on dense Layer 0, active on Layer 3)', () => {
    const scene = compileModelScene(makeDeepSeekV3Evidence())
    const spec = scene.archSpec

    const mlaHit = mlaBlock.detect({ spec, layerIdx: 0 })
    expect(mlaHit).not.toBeNull()
    expect(mlaHit?.mla.kv_lora_rank).toBe(512)
    expect(mlaHit?.mla.qk_rope_head_dim).toBe(64)

    expect(moeBlock.detect({ spec, layerIdx: 0 })).toBeNull()
    const moeL3 = moeBlock.detect({ spec, layerIdx: 3 })
    expect(moeL3).not.toBeNull()
    expect(moeL3?.numExperts).toBe(256)
    expect(moeL3?.expertsPerTok).toBe(8)
    expect(moeL3?.sharedExperts).toBe(1)

    const treeL0 = scene.buildSemanticTreeForLayer(0, 0)
    const treeL3 = scene.buildSemanticTreeForLayer(3, 0)
    const jsonL0 = JSON.stringify(treeL0)
    const jsonL3 = JSON.stringify(treeL3)
    expect(jsonL0).toContain('layer_0_qa')
    expect(jsonL0).not.toContain('layer_0_moe')
    expect(jsonL3).toContain('layer_3_moe')
    expect(jsonL3).toContain('layer_3_shared_experts')
  })

  it('runs build2D & narrateStage directly on VAE (dynamic 4x/8x downsampling)', () => {
    expect(computeVaeDownsampleFactor({ block_out_channels: [64, 128, 256] })).toBe(4)
    expect(computeVaeDownsampleFactor({ block_out_channels: [128, 256, 512, 512] })).toBe(8)

    const sdxlEv = createEvidenceFromFixtures({
      repoId: 'stabilityai/stable-diffusion-xl-base-1.0',
      modelIndex: {
        _class_name: 'StableDiffusionXLPipeline',
        unet: ['diffusers', 'UNet2DConditionModel'],
        vae: ['diffusers', 'AutoencoderKL'],
        text_encoder: ['transformers', 'CLIPTextModel'],
      },
      subConfigs: {
        unet: { block_out_channels: [320, 640, 1280] },
        vae: { block_out_channels: [64, 128, 256] },
      },
      weightMap: {
        'unet.down_blocks.0.resnets.0.conv1.weight': 'u.safetensors',
        'vae.decoder.conv_out.weight': 'v.safetensors',
      },
    })
    const scene = compileModelScene(sdxlEv)
    expect(scene.archSpec.vae_downsample_factor).toBe(4)
    const vaeDetected = vaeBlock.detect({ spec: scene.archSpec })
    expect(vaeDetected?.downsampleFactor).toBe(4)

    const vaeNode = runBlock2DForRole('codec', { spec: scene.archSpec }, {
      spec: scene.archSpec,
      layerIdx: 0,
      component: 'vision',
      idPrefix: 'test',
      hiddenSize: 128,
      isCausal: false,
      helpers: {
        tref: t => ({ name: t.name, shape: t.shape, dtype: t.dtype, numel: t.numel, bytes: t.bytes, shard: t.shard }),
        findAny: () => [],
        resolveParamInfo: (_ts, est) => ({
          params: est,
          verified_params: null,
          estimated_params: est,
          param_source: 'config_estimate',
        }),
        getShapeStr: s => (s ? `[${s.join(' x ')}]` : null),
        linearShapeStr: () => null,
      },
    })
    expect(vaeNode?.label).toContain('4x')
    expect(vaeBlock.composableBlueprints?.vae_encoder.length).toBeGreaterThanOrEqual(3)
    expect(vaeBlock.composableBlueprints?.vae_decoder.length).toBeGreaterThanOrEqual(3)

    const vaeAtlas = scene.buildAtlas({
      tokens: DEFAULT_TOKENS,
      grid: null,
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    const vaeTimeline = scene.buildFlowTimeline({
      prompt: 'sunset',
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    expect(vaeTimeline.length).toBeGreaterThan(4)
    for (const s of vaeTimeline) {
      expect(vaeAtlas.flows.has(s.id), `missing SDXL atlas flow '${s.id}'`).toBe(true)
    }
    const vaeStage = vaeTimeline.find(s => /vae/i.test(s.id))!
    expect(vaeStage).toBeDefined()
    const vaeNar = runBlockNarration(vaeStage, {
      spec: scene.archSpec,
      tokens: ['sunset'],
      grid: null,
      layer: 0,
      visionLayer: 0,
    })
    expect(vaeNar?.headline.length).toBeGreaterThan(5)
  })

  it('binds 100% of MLA, MoE & VAE stages into 3D atlas.flows across DeepSeek-V3 and FLUX.1-dev', () => {
    const dsScene = compileModelScene(makeDeepSeekV3Evidence())
    const dsLayout = dsScene.computeLayout(makeWs(3, 3))
    expect(dsLayout.allNodes.has('layer_3_qa')).toBe(true)
    expect(dsLayout.allNodes.has('layer_3_router')).toBe(true)

    const dsTimeline = dsScene.buildFlowTimeline({
      prompt: 'DeepSeek',
      preset: 3,
      selectedLayer: 3,
      selectedVisionLayer: 0,
    })
    const dsAtlas = dsScene.buildAtlas({
      tokens: DEFAULT_TOKENS,
      grid: null,
      preset: 3,
      selectedLayer: 3,
      selectedVisionLayer: 0,
    })
    for (const stage of dsTimeline) {
      expect(dsAtlas.flows.has(stage.id), `missing DeepSeek-V3 3D flow '${stage.id}'`).toBe(true)
    }
    expect(dsAtlas.texts.some(t => t.id === 'tL3_mla_badge')).toBe(true)
    expect(dsAtlas.blockById.has('tL3_shared_expert')).toBe(true)

    const mlaNar = dsScene.narrateStage(dsTimeline.find(s => s.id === 'mla_latent_proj')!, {
      tokens: ['DeepSeek'],
      grid: null,
      layer: 3,
      visionLayer: 0,
    })
    expect(mlaNar.body.join(' ')).toContain('512')
    const moeNar = dsScene.narrateStage(dsTimeline.find(s => s.id === 'moe_router')!, {
      tokens: ['DeepSeek'],
      grid: null,
      layer: 3,
      visionLayer: 0,
    })
    expect(moeNar.body.join(' ')).toContain('256')

    const fluxScene = compileModelScene(
      createEvidenceFromFixtures({
        repoId: 'black-forest-labs/FLUX.1-dev',
        modelIndex: {
          _class_name: 'FluxPipeline',
          transformer: ['diffusers', 'FluxTransformer2DModel'],
          vae: ['diffusers', 'AutoencoderKL'],
          text_encoder: ['transformers', 'CLIPTextModel'],
        },
        subConfigs: {
          transformer: { num_layers: 19, num_single_layers: 38, attention_head_dim: 128, num_attention_heads: 24 },
          vae: { latent_channels: 16, block_out_channels: [128, 256, 512, 512] },
        },
        weightMap: {
          'transformer.double_blocks.0.img_attn.qkv.weight': 't.safetensors',
          'vae.decoder.conv_out.weight': 'v.safetensors',
        },
      }),
    )
    const fluxAtlas = fluxScene.buildAtlas({
      tokens: DEFAULT_TOKENS,
      grid: null,
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    const fluxTimeline = fluxScene.buildFlowTimeline({
      prompt: 'flux',
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    for (const stage of fluxTimeline) {
      expect(fluxAtlas.flows.has(stage.id), `missing FLUX 3D flow '${stage.id}'`).toBe(true)
    }
    expect(fluxAtlas.blocks.some(b => b.id.includes('__vae_lvl_'))).toBe(true)
  })

  it('enforces strict block boundaries: zero any casts, zero three/visualization leakage in core blocks, and retired legacy parts/moe.ts', () => {
    const rawBlockFiles = import.meta.glob('../blocks/**/*.ts', {
      query: '?raw',
      import: 'default',
      eager: true,
    })
    const entries = Object.entries(rawBlockFiles)
    expect(entries.length).toBeGreaterThanOrEqual(16)

    for (const [filePath, raw] of entries) {
      const src = typeof raw === 'string' ? raw : ''
      expect(src.length, `${filePath} should load`).toBeGreaterThan(0)
      expect(src, `disallowed any cast in ${filePath}`).not.toMatch(/:\s*any\b|\bas\s+any\b/)
      if (
        !filePath.endsWith('atlas3d.ts') &&
        !filePath.endsWith('atlas3dTypes.ts') &&
        !filePath.endsWith('atlas3dRegistry.ts')
      ) {
        const importLines = src
          .split('\n')
          .filter(line => /^\s*(import|export)\b/.test(line))
          .join('\n')
        expect(importLines, `illegal three import in ${filePath}`).not.toMatch(/['"]three['"]/)
        expect(importLines, `illegal visualization/ import in ${filePath}`).not.toMatch(/visualization\//)
        expect(importLines, `illegal react import in ${filePath}`).not.toMatch(/['"]react['"]/)
        expect(importLines, `illegal api.ts import in ${filePath}`).not.toMatch(/shared\/api\/api/)
      }
    }

    const atlasParts = Object.keys(import.meta.glob('../../visualization/diagram/atlas/parts/*.ts'))
    expect(atlasParts.some(p => p.endsWith('/moe.ts'))).toBe(false)

    const rawModularIndex = import.meta.glob('../index.ts', {
      query: '?raw',
      import: 'default',
      eager: true,
    })
    const indexSrc = String(Object.values(rawModularIndex)[0] ?? '')
    expect(indexSrc.length).toBeGreaterThan(0)
    expect(indexSrc).not.toContain('atlas3d')
  })
})
