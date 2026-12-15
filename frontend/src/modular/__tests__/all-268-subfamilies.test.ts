import { beforeAll, describe, expect, it } from 'vitest'
import {
  compileModelScene,
  createEvidenceFromFixtures,
  getAllCatalogSubfamilies,
  listArchetypeEngines,
  preloadAllSubfamilies,
  preloadAtlasBuilder,
} from '../index'
import type { SubfamilyCatalogEntry } from '../../engine/domains/types'

function buildSynthEvidenceForSubfamily(entry: SubfamilyCatalogEntry) {
  const sid = entry.id
  if (sid === 'multimodal.token_fusion_mlp') {
    return createEvidenceFromFixtures({
      repoId: `test/${sid}`,
      rawConfig: {
        model_type: 'llava',
        vision_config: { model_type: 'clip_vision_model', hidden_size: 1024, intermediate_size: 4096, num_hidden_layers: 24, num_attention_heads: 16, image_size: 336, patch_size: 14 },
        text_config: { model_type: 'llama', hidden_size: 4096, intermediate_size: 11008, num_hidden_layers: 32, num_attention_heads: 32, num_key_value_heads: 8, vocab_size: 32064 },
      },
    })
  }
  if (sid === 'multimodal.spatial_merger_vlm') {
    return createEvidenceFromFixtures({
      repoId: `test/${sid}`,
      rawConfig: {
        model_type: 'qwen2_5_vl',
        vision_config: { model_type: 'qwen2_5_vl', hidden_size: 1280, intermediate_size: 3420, depth: 32, num_heads: 16, patch_size: 14, spatial_merge_size: 2, out_hidden_size: 3584 },
        text_config: { model_type: 'qwen2_5_vl_text', hidden_size: 3584, intermediate_size: 18944, num_hidden_layers: 28, num_attention_heads: 28, num_key_value_heads: 4, vocab_size: 152064 },
      },
    })
  }
  if (sid === 'multimodal.cross_attention_vlm') {
    return createEvidenceFromFixtures({
      repoId: `test/${sid}`,
      rawConfig: {
        model_type: 'mllama',
        vision_config: { model_type: 'mllama_vision_model', hidden_size: 1280, intermediate_size: 5120, num_hidden_layers: 32, num_attention_heads: 16, image_size: 560, patch_size: 14 },
        text_config: { model_type: 'mllama_text_model', hidden_size: 4096, intermediate_size: 14336, num_hidden_layers: 40, num_attention_heads: 32, num_key_value_heads: 8, vocab_size: 128256, cross_attention_layers: [3, 8, 13, 18, 23, 28, 33, 38] },
      },
    })
  }
  if (sid === 'multimodal.vision_encoder_decoder') {
    return createEvidenceFromFixtures({
      repoId: `test/${sid}`,
      rawConfig: {
        model_type: 'florence2',
        vision_config: { model_type: 'florence2_vision', hidden_size: 1024, intermediate_size: 4096, num_hidden_layers: 12, num_attention_heads: 16, image_size: 768, patch_size: 16 },
        text_config: { model_type: 'bart', d_model: 1024, d_ff: 4096, encoder_layers: 12, decoder_layers: 12, encoder_attention_heads: 16, decoder_attention_heads: 16, vocab_size: 51289, is_encoder_decoder: true },
      },
    })
  }

  const cfg: Record<string, any> = {
    hidden_size: 768,
    num_hidden_layers: 12,
    num_attention_heads: 12,
  }
  if (entry.domainFamily === 'vision') {
    cfg.image_size = 224
    cfg.patch_size = 16
  }
  if (sid === 'text.encoder_decoder') {
    cfg.is_encoder_decoder = true
    cfg.d_model = 512
    cfg.d_ff = 2048
    cfg.num_layers = 6
    cfg.num_decoder_layers = 6
    cfg.num_heads = 8
    cfg.vocab_size = 32128
  }
  if (sid === 'text.causal_moe') {
    cfg.num_experts = 16
    cfg.num_experts_per_tok = 2
    cfg.moe_intermediate_size = 512
  }
  if (sid === 'text.causal_mla') {
    cfg.kv_lora_rank = 512
    cfg.q_lora_rank = 1536
    cfg.qk_nope_head_dim = 128
    cfg.qk_rope_head_dim = 64
    cfg.v_head_dim = 128
  }
  if (sid === 'text.hybrid_linear_attention') {
    cfg.linear_num_key_heads = 8
    cfg.linear_num_value_heads = 16
    cfg.layer_types = ['linear_attention', 'linear_attention', 'linear_attention', 'full_attention']
  }
  if (sid === 'vision.hierarchical_transformer') {
    cfg.embed_dim = 96
    cfg.depths = [2, 2, 6, 2]
    cfg.num_heads = [3, 6, 12, 24]
    cfg.patch_size = 4
    cfg.window_size = 7
  }
  if (sid === 'vision.windowed_plus_global_vit') {
    cfg.image_size = 560
    cfg.patch_size = 14
    cfg.vision_global_layers = [3, 7, 11]
  }

  let modelIndex: Record<string, any> | null = null
  if (entry.diffusersClasses?.length) {
    cfg._class_name = entry.diffusersClasses[0]
    modelIndex = { _class_name: entry.diffusersClasses[0] }
  } else if (entry.modelTypes?.length) {
    cfg.model_type = entry.modelTypes[0]
  } else if (entry.architectures?.length) {
    cfg.architectures = [entry.architectures[0]]
    cfg.model_type = sid.split('.')[1]
  } else {
    cfg.model_type = sid.split('.')[1]
  }
  for (const k of entry.configKeys ?? []) {
    cfg[k] = k === 'layer_types' ? ['sliding_attention', 'full_attention'] : 8
  }
  return createEvidenceFromFixtures({
    repoId: `test/${sid}`,
    rawConfig: cfg,
    modelIndex,
    safeTensorsSource: 'none',
  })
}

describe('Milestone 5 CI Gate: All 268 Sub-Families End-to-End', () => {
  beforeAll(async () => {
    await preloadAllSubfamilies()
    await preloadAtlasBuilder()
  })

  it('compiles all 268 subfamilies with valid 2D SVGs, 100% 3D atlas.flows binding, and rich narrations', () => {
    const subs = getAllCatalogSubfamilies()
    expect(subs.length).toBe(268)
    const archIds = new Set(listArchetypeEngines().map(a => a.id))
    const state = {
      preset: 3 as const,
      expandedIds: new Set<string>(),
      collapsedIds: new Set<string>(),
      selectedLayer: 0,
      selectedVisionLayer: 0,
      selectedNodeId: null,
      focusedNodeId: null,
    }

    for (const entry of subs) {
      const ev = buildSynthEvidenceForSubfamily(entry)
      const scene = compileModelScene(ev)
      expect(scene.detection.subfamilyId, `expected ${entry.id}, got ${scene.detection.subfamilyId}`).toBe(entry.id)
      expect(archIds.has(scene.detection.archetypeId), `unregistered archetype ${scene.detection.archetypeId}`).toBe(true)

      const layout = scene.computeLayout(state)
      expect(layout.allNodes.size, `${entry.id} empty layout`).toBeGreaterThan(0)
      const svg = scene.renderSvg(state)
      expect(svg).toContain('<svg')
      expect(svg).not.toMatch(/(?:x|y|width|height|d|viewBox)="[^"]*\bNaN\b|>\s*(?:NaN|undefined)\s*</)

      const atlas = scene.buildAtlas({
        tokens: [{ text: 'Hello', tokenId: 1 }],
        grid: null,
        depth: 'compact',
        preset: 3,
        selectedLayer: 0,
        selectedVisionLayer: 0,
      })
      expect(atlas.blocks.length, `${entry.id} sparse atlas blocks`).toBeGreaterThanOrEqual(6)

      const timeline = scene.buildFlowTimeline({
        prompt: 'Sample test prompt',
        preset: 3,
        selectedLayer: 0,
        selectedVisionLayer: 0,
      })
      expect(timeline.length, `${entry.id} sparse flow timeline`).toBeGreaterThanOrEqual(10)
      for (const stage of timeline) {
        expect(atlas.flows.has(stage.id), `${entry.id}: missing 3D flow '${stage.id}'`).toBe(true)
        const nar = scene.narrateStage(stage, { tokens: ['Sample'], grid: null, layer: 0, visionLayer: 0 })
        expect(nar.headline.length, `${entry.id}:${stage.id} empty headline`).toBeGreaterThan(0)
      }
      const steps = scene.getWalkthroughSteps(3, 0, 0)
      expect(steps.length, `${entry.id} empty walkthrough`).toBeGreaterThanOrEqual(4)
    }
  })
})
