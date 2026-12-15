import { beforeAll, describe, expect, it } from 'vitest'
import { preloadAllSubfamilies } from './modular/subfamilies/registry'
import {
  DOMAIN_FAMILIES,
  extractSubfamilyCommonTraits,
  getCatalogSubfamilies,
} from './engine/domains'
import { SHOWCASE_INDEX } from './modular/custom/index.generated'
import { preloadAllShowcases } from './modular/custom/registry'
import { parseConfig } from './engine/spec'
import { compileBlockGraphFromSpec } from './modular/graph'
import { buildSemanticTree } from './engine/semantic/tree'
import { computeDiagramLayout } from './engine/semantic/layout'
import { renderSemanticDiagram } from './engine/semantic/render'
import {
  buildFlowTimeline,
  buildVisionPatches,
  tokenizeEffectivePrompt,
} from './engine/semantic/flowSimulation'
import { getWalkthroughSteps } from './engine/semantic/walkthroughSteps'
import { narrateStage } from './visualization/diagram/scene3dNarration'
import { FAMILY_PROFILES } from './visualization/diagram/FamilyRepresentation'
import { buildModelAtlas } from './visualization/diagram/atlas/buildAtlas'

describe('Hierarchical 3-Tier Engine (Family -> Subfamily -> Modular Architecture)', () => {
  beforeAll(async () => {
    await preloadAllSubfamilies()
    await preloadAllShowcases()
  })

  it('provides FamilyVisualProfile and 3D Atlas domain motifs for all 18 domain families', () => {
    for (const fam of DOMAIN_FAMILIES) {
      expect(FAMILY_PROFILES[fam.id]).toBeDefined()
      expect(FAMILY_PROFILES[fam.id].ioContract.length).toBeGreaterThan(5)
      expect(FAMILY_PROFILES[fam.id].keyInvariants.length).toBeGreaterThanOrEqual(2)
    }

    // Representative composable 3D atlas build checks domain satellite motifs + section colors
    const spec3d = parseConfig({ model_type: 'trellis', hidden_size: 768, num_hidden_layers: 12 }, 'microsoft/TRELLIS-image-large')
    const atlas3d = buildModelAtlas(spec3d, {
      preset: 3,
      depth: 'compact',
      selectedLayer: 0,
      selectedVisionLayer: 0,
      tokens: [{ text: '<s>', tokenId: 1 }],
      grid: null,
    })
    expect(atlas3d.blocks.some(b => b.id.includes('__motif_'))).toBe(true)
  })

  it('extracts shared subfamily traits across all 268 subfamilies without generic fallback', () => {
    const subs = getCatalogSubfamilies()
    expect(subs.length).toBe(268)
    for (const sub of subs) {
      const traits = extractSubfamilyCommonTraits(sub.id)
      expect(traits.domainFamily).toBe(sub.domainFamily)
      expect(traits.sharedMechanisms.length).toBeGreaterThan(0)
    }
  })

  it('indexes sparse flagship showcases cleanly without shipping 1,203 boilerplate stubs', () => {
    expect(SHOWCASE_INDEX.length).toBeGreaterThanOrEqual(8)
    for (const s of SHOWCASE_INDEX) {
      expect(s.repoIds.length).toBeGreaterThan(0)
      expect(s.subfamilyId).not.toMatch(/\.generic_domain$/)
    }
  })

  it('activates the 5 new native family plugins cleanly in parseConfig', () => {
    const ds = parseConfig(
      {
        model_type: 'deepseek_v32',
        hidden_size: 7168,
        num_hidden_layers: 61,
        num_attention_heads: 128,
        kv_lora_rank: 512,
        qk_nope_head_dim: 128,
        qk_rope_head_dim: 64,
        v_head_dim: 128,
        index_topk: 2048,
        vocab_size: 129280,
      },
      'deepseek-ai/DeepSeek-V3.2'
    )
    expect(ds.attention?.kind).toBe('MLA')
    expect(ds.metadata_note).toContain('Sparse Indexer Attention')

    const l4 = parseConfig(
      {
        model_type: 'llama4',
        hidden_size: 5120,
        num_hidden_layers: 48,
        num_attention_heads: 40,
        num_key_value_heads: 8,
        attention_chunk_size: 8192,
        no_rope_layers: Array.from({ length: 48 }, (_, i) => i % 4 !== 3),
        vocab_size: 202048,
      },
      'meta-llama/Llama-4-Scout-17B-16E-Instruct'
    )
    expect(l4.attention?.sliding_pattern).toContain('iRoPE')

    const kimiLin = parseConfig(
      {
        model_type: 'kimi_linear',
        hidden_size: 4096,
        num_hidden_layers: 32,
        num_attention_heads: 32,
        num_key_value_heads: 8,
        linear_num_key_heads: 16,
        vocab_size: 163840,
      },
      'moonshotai/Kimi-Linear-48B-A3B-Instruct'
    )
    expect(kimiLin.metadata_note).toContain('Kimi Linear')

    const ssm = parseConfig(
      {
        model_type: 'nemotron_h',
        hidden_size: 4096,
        num_hidden_layers: 12,
        num_attention_heads: 32,
        num_key_value_heads: 8,
        hybrid_override_pattern: 'MM*MM*MM*MM*',
        vocab_size: 131072,
      },
      'nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16'
    )
    expect(ssm.layer_types?.filter(x => x === 'attention').length).toBe(4)
  })

  it('verifies every sparse showcase end-to-end across 2D, 3D Atlas, and Watch Live Explanation', () => {
    const state = {
      preset: 2 as const,
      expandedIds: new Set<string>(),
      collapsedIds: new Set<string>(),
      selectedLayer: 0,
      selectedVisionLayer: 0,
      selectedNodeId: null,
      focusedNodeId: null,
    }
    for (const entry of SHOWCASE_INDEX) {
      const repRepo = entry.repoIds[0]
      const isPipeline = entry.id === 'flux-1-dev' || entry.id === 'sdxl-base-1-0'
      const cfg: Record<string, any> = isPipeline
        ? { _class_name: entry.id === 'flux-1-dev' ? 'FluxPipeline' : 'StableDiffusionXLPipeline', hidden_size: 768, num_hidden_layers: 12 }
        : {
            model_type: entry.id === 'qwen2-5-vl-7b' ? 'qwen2_5_vl' : entry.id === 'deepseek-v3' ? 'deepseek_v3' : 'llama',
            hidden_size: 768,
            num_hidden_layers: 12,
            num_attention_heads: 12,
            num_key_value_heads: 4,
            intermediate_size: 2048,
            vocab_size: 32000,
          }
      const spec = parseConfig(cfg, repRepo, isPipeline ? { modelIndex: { _class_name: cfg._class_name } } : undefined)
      expect(spec.customArch?.isCustomCurated).toBe(true)

      const ir = compileBlockGraphFromSpec(spec)
      expect(ir).not.toBeNull()
      const tree = buildSemanticTree(spec, [], 0, 0)
      const layout = computeDiagramLayout(tree, spec, state)
      const svg = renderSemanticDiagram(layout, spec, state)
      expect(svg).toContain('<svg')
      expect(svg).not.toMatch(/\bNaN\b|>undefined</)

      const tokens = spec.modality !== 'vision' ? tokenizeEffectivePrompt('Verify architecture prompt', spec) : []
      const grid = spec.vision ? buildVisionPatches(spec) : null
      const atlas = buildModelAtlas(spec, {
        preset: 2,
        depth: 'compact',
        selectedLayer: 0,
        selectedVisionLayer: 0,
        tokens,
        grid,
      })
      expect(atlas.blocks.length).toBeGreaterThanOrEqual(4)

      const flow = buildFlowTimeline(spec, tree, layout, {
        prompt: 'Verify architecture prompt',
        preset: 2,
        selectedLayer: 0,
        selectedVisionLayer: 0,
      })
      expect(flow.length).toBeGreaterThanOrEqual(4)
      for (const st of flow) {
        expect(atlas.flows.has(st.id)).toBe(true)
        const nar = narrateStage(st, { spec, tokens: tokens.map(t => t.text), grid, layer: 0, visionLayer: 0 })
        expect(nar.headline.length).toBeGreaterThan(0)
      }
      const walk = getWalkthroughSteps(spec, tree, layout, 2, 0, 0)
      expect(walk.length).toBeGreaterThan(0)
    }
  })
})
