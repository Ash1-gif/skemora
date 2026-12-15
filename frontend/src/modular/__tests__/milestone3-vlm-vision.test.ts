import { describe, expect, it, beforeAll, beforeEach } from 'vitest'
import { clearApiCache } from '../../shared/api/api'
import { compileModelScene, createEvidenceFromFixtures, preloadAtlasBuilder, resolveMatchingPrimitives } from '../index'

const DEFAULT_TOKENS = [{ text: '<image>', tokenId: 151655 }, { text: 'Describe', tokenId: 400 }]
const DEFAULT_GRID = {
  rows: 16,
  cols: 16,
  patchSize: 14,
  numPatches: 256,
  hasCls: false,
  numRegisters: 0,
  spatialMergeSize: 2,
  mergedTokens: 64,
  totalVisionTokens: 64,
  imageHeight: 224,
  imageWidth: 224,
  channels: 3,
  temporalPatchSize: null,
}

describe('Milestone 3: VLM & Vision Backbone Recursive Archetypes', () => {
  beforeAll(async () => {
    await preloadAtlasBuilder()
  })
  beforeEach(() => {
    clearApiCache()
  })

  it('compiles un-overridden Qwen/Qwen2.5-VL-7B-Instruct via vlm_dual_tower with M-RoPE, Spatial Merger & 100% atlas flows', () => {
    const wm: Record<string, string> = {
      'visual.patch_embed.proj.weight': 's1',
      'visual.merger.mlp.0.weight': 's1',
      'visual.merger.mlp.2.weight': 's1',
      'model.embed_tokens.weight': 's1',
      'lm_head.weight': 's4',
    }
    for (let i = 0; i < 4; i++) {
      wm[`visual.blocks.${i}.attn.qkv.weight`] = 's1'
      wm[`visual.blocks.${i}.mlp.gate_proj.weight`] = 's1'
      wm[`model.layers.${i}.self_attn.q_proj.weight`] = 's2'
      wm[`model.layers.${i}.mlp.gate_proj.weight`] = 's2'
    }

    const ev = createEvidenceFromFixtures({
      repoId: 'Qwen/Qwen2.5-VL-7B-Instruct',
      rawConfig: {
        model_type: 'qwen2_5_vl',
        architectures: ['Qwen2_5_VLForConditionalGeneration'],
        hidden_size: 3584,
        num_hidden_layers: 28,
        num_attention_heads: 28,
        num_key_value_heads: 4,
        intermediate_size: 18944,
        vocab_size: 152064,
        rope_theta: 1000000,
        rope_scaling: { type: 'mrope', mrope_section: [16, 24, 24] },
        vision_config: {
          model_type: 'qwen2_5_vl',
          hidden_size: 1280,
          intermediate_size: 3420,
          depth: 32,
          num_heads: 16,
          patch_size: 14,
          temporal_patch_size: 2,
          spatial_merge_size: 2,
          window_size: 112,
          fullatt_block_indexes: [7, 15, 23, 31],
          out_hidden_size: 3584,
        },
      },
      weightMap: wm,
    })

    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('vlm_dual_tower')
    expect(scene.archSpec.modality).toBe('vlm')
    expect(scene.archSpec.vision).toBeTruthy()
    expect(scene.archSpec.projector?.kind).toBe('qwen_spatial_merger')
    expect(scene.archSpec.fusion?.mrope_section).toEqual([16, 24, 24])

    const primIds = resolveMatchingPrimitives(ev, scene.archSpec).map(p => p.id)
    expect(primIds).toEqual(expect.arrayContaining(['prim.vision_tower', 'prim.projector', 'prim.attention', 'prim.mlp']))

    // Check All vs Vision vs Projector vs Text stage filtering
    const layoutAll = scene.computeLayout({
      preset: 2,
      expandedIds: new Set(),
      collapsedIds: new Set(),
      selectedLayer: 0,
      selectedVisionLayer: 7,
      activeStage: 'all',
      selectedNodeId: null,
      focusedNodeId: null,
    })
    const layoutVisionOnly = scene.computeLayout({
      preset: 2,
      expandedIds: new Set(),
      collapsedIds: new Set(),
      selectedLayer: 0,
      selectedVisionLayer: 7,
      activeStage: 'vision',
      selectedNodeId: null,
      focusedNodeId: null,
    })
    expect(layoutAll.allNodes.size).toBeGreaterThan(layoutVisionOnly.allNodes.size)

    const timeline = scene.buildFlowTimeline({
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 7,
      prompt: '<image> Describe',
      imagePreset: '224',
    })
    const atlas = scene.buildAtlas({
      tokens: DEFAULT_TOKENS,
      grid: DEFAULT_GRID,
      depth: 'standard',
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 7,
    })
    for (const s of timeline) {
      expect(atlas.flows.has(s.id), `missing VLM atlas flow '${s.id}'`).toBe(true)
    }
    const mmStage = timeline.find(s => s.id === 'mm_fusion')!
    const nar = scene.narrateStage(mmStage, { tokens: ['<image>', 'Describe'], grid: DEFAULT_GRID, layer: 0, visionLayer: 7 })
    expect(nar.analogy).toContain('M-RoPE')
  })

  it('compiles un-overridden google/gemma-3-4b-it via vlm_dual_tower preserving sandwich norm & SigLIP vision tower', () => {
    const ev = createEvidenceFromFixtures({
      repoId: 'google/gemma-3-4b-it',
      rawConfig: {
        model_type: 'gemma3',
        architectures: ['Gemma3ForConditionalGeneration'],
        text_config: {
          model_type: 'gemma3_text',
          hidden_size: 2560,
          num_hidden_layers: 34,
          num_attention_heads: 8,
          num_key_value_heads: 4,
          head_dim: 256,
          intermediate_size: 10240,
          vocab_size: 262208,
          sliding_window: 1024,
        },
        vision_config: {
          model_type: 'siglip_vision_model',
          hidden_size: 1152,
          intermediate_size: 4304,
          num_hidden_layers: 27,
          num_attention_heads: 16,
          image_size: 896,
          patch_size: 14,
        },
        mm_tokens_per_image: 256,
      },
      weightMap: {
        'vision_tower.vision_model.embeddings.patch_embedding.weight': 's1',
        'multi_modal_projector.mm_soft_emb_norm.weight': 's1',
        'language_model.model.embed_tokens.weight': 's1',
        'language_model.model.layers.0.self_attn.q_proj.weight': 's1',
      },
    })
    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('vlm_dual_tower')
    expect(scene.archSpec.modality).toBe('vlm')
    expect(scene.archSpec.vision?.hidden_size).toBe(1152)
    expect(scene.archSpec.projector?.tokens_per_image).toBe(256)

    const timeline = scene.buildFlowTimeline({
      preset: 2,
      selectedLayer: 0,
      selectedVisionLayer: 0,
      prompt: '<image> Hi',
      imagePreset: '224',
    })
    const atlas = scene.buildAtlas({
      tokens: DEFAULT_TOKENS,
      grid: DEFAULT_GRID,
      depth: 'standard',
      preset: 2,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    for (const s of timeline) {
      expect(atlas.flows.has(s.id), `missing Gemma3 VLM atlas flow '${s.id}'`).toBe(true)
    }
  })

  it('compiles un-overridden google/siglip-so400m-patch14-384 via vision_backbone with 100% atlas flows', () => {
    const ev = createEvidenceFromFixtures({
      repoId: 'google/siglip-so400m-patch14-384',
      rawConfig: {
        model_type: 'siglip',
        architectures: ['SiglipModel'],
        vision_config: {
          model_type: 'siglip_vision_model',
          hidden_size: 1152,
          intermediate_size: 4304,
          num_hidden_layers: 27,
          num_attention_heads: 16,
          image_size: 384,
          patch_size: 14,
        },
      },
      weightMap: {
        'vision_model.embeddings.patch_embedding.weight': 'model.safetensors',
        'vision_model.encoder.layers.0.self_attn.q_proj.weight': 'model.safetensors',
        'vision_model.head.probe': 'model.safetensors',
      },
    })
    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('vision_backbone')
    expect(scene.archSpec.modality).toBe('vision')
    expect(scene.archSpec.vision?.patch_size).toBe(14)

    const timeline = scene.buildFlowTimeline({
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
      prompt: '',
      imagePreset: '384',
    })
    const atlas = scene.buildAtlas({
      tokens: [{ text: '[IMG]', tokenId: 0 }],
      grid: DEFAULT_GRID,
      depth: 'standard',
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    for (const s of timeline) {
      expect(atlas.flows.has(s.id), `missing SigLIP atlas flow '${s.id}'`).toBe(true)
    }
  })
})
