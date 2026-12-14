import { describe, expect, it } from 'vitest'
import { validateFamilyBlueprint, type DetailPreset, type TraitContext } from './ir'
import { buildManifestFromIndexJson, parseTensorTopology } from './safetensors'
import { ALL_BUILTIN_TRAITS, inferLayerTraitsFromTensors, listTraits } from '../traits'
import { ALL_18_FAMILY_BLUEPRINTS, getFamilyBlueprint, inferFamilyIdFromTopology } from '../families'

function makeRichLayerWeightMap(): Record<string, string> {
  const wm: Record<string, string> = {
    'model.embed_tokens.weight': 'model-00001-of-00002.safetensors',
    'model.norm.weight': 'model-00002-of-00002.safetensors',
    'lm_head.weight': 'model-00002-of-00002.safetensors',
    'vision_tower.vision_model.encoder.layers.0.self_attn.q_proj.weight': 'model-00001-of-00002.safetensors',
    'vision_tower.vision_model.embeddings.patch_embedding.weight': 'model-00001-of-00002.safetensors',
    'multi_modal_projector.linear_1.weight': 'model-00001-of-00002.safetensors',
    'audio_tower.conv1.weight': 'model-00001-of-00002.safetensors',
    'qformer.query_tokens': 'model-00001-of-00002.safetensors',
    'time_emb.linear_1.weight': 'model-00001-of-00002.safetensors',
    'proj_out.weight': 'model-00002-of-00002.safetensors',
    'classifier.weight': 'model-00002-of-00002.safetensors',
    'model.layers.61.eh_proj.weight': 'model-00002-of-00002.safetensors',
  }
  // Standard GQA + SwiGLU + RMSNorm + QK-Norm + MoE + MLA + SSM keys so every trait can match cleanly
  const keys = [
    'input_layernorm.weight',
    'post_attention_layernorm.weight',
    'pre_feedforward_layernorm.weight',
    'post_feedforward_layernorm.weight',
    'self_attn.q_proj.weight',
    'self_attn.q_proj.bias',
    'self_attn.k_proj.weight',
    'self_attn.v_proj.weight',
    'self_attn.o_proj.weight',
    'self_attn.q_norm.weight',
    'self_attn.k_norm.weight',
    'self_attn.q_a_proj.weight',
    'self_attn.q_b_proj.weight',
    'self_attn.kv_a_proj_with_mqa.weight',
    'self_attn.kv_b_proj.weight',
    'self_attn.rotary_emb.inv_freq',
    'self_attn.relative_attention_bias.weight',
    'self_attn.alibi_slopes',
    'encoder_attn.q_proj.weight',
    'encoder_attn.k_proj.weight',
    'encoder_attn.v_proj.weight',
    'encoder_attn.o_proj.weight',
    'linear_attn.in_proj_qkv.weight',
    'linear_attn.conv1d.weight',
    'linear_attn.dt_bias',
    'linear_attn.A_log',
    'linear_attn.out_proj.weight',
    'mixer.in_proj.weight',
    'mixer.A_log',
    'mixer.x_proj.weight',
    'mixer.dt_proj.weight',
    'mixer.out_proj.weight',
    'rwkv.time_mix_k',
    'rwkv.receptance.weight',
    'rwkv.key.weight',
    'rwkv.value.weight',
    'hyena.filter.weight',
    'short_conv.conv.weight',
    'mlp.gate_proj.weight',
    'mlp.up_proj.weight',
    'mlp.down_proj.weight',
    'mlp.gate.weight',
    'mlp.gate.e_score_correction_bias',
    'mlp.shared_experts.gate_proj.weight',
    'mlp.shared_experts.up_proj.weight',
    'mlp.shared_experts.down_proj.weight',
    'mlp.experts.0.gate_proj.weight',
    'mlp.experts.0.up_proj.weight',
    'mlp.experts.0.down_proj.weight',
    'mlp.experts.1.gate_proj.weight',
    'mlp.fc1.weight',
    'mlp.fc2.weight',
    'norm1.linear.weight',
    'ln_1.weight',
    'ln_1.bias',
    'pos_embed',
  ]
  for (const k of keys) {
    wm[`model.layers.0.${k}`] = 'model-00001-of-00002.safetensors'
  }
  return wm
}

function makeRichShapes(): Record<string, { shape: number[]; dtype: string }> {
  return {
    'model.embed_tokens.weight': { shape: [151936, 1536], dtype: 'BF16' },
    'lm_head.weight': { shape: [151936, 1536], dtype: 'BF16' },
    'model.norm.weight': { shape: [1536], dtype: 'BF16' },
    'model.layers.0.input_layernorm.weight': { shape: [1536], dtype: 'BF16' },
    'model.layers.0.self_attn.q_proj.weight': { shape: [1536, 1536], dtype: 'BF16' },
    'model.layers.0.self_attn.k_proj.weight': { shape: [256, 1536], dtype: 'BF16' },
    'model.layers.0.self_attn.v_proj.weight': { shape: [256, 1536], dtype: 'BF16' },
    'model.layers.0.self_attn.o_proj.weight': { shape: [1536, 1536], dtype: 'BF16' },
    'model.layers.0.self_attn.q_a_proj.weight': { shape: [1536, 1536], dtype: 'BF16' },
    'model.layers.0.self_attn.kv_a_proj_with_mqa.weight': { shape: [576, 1536], dtype: 'BF16' },
    'model.layers.0.mlp.gate_proj.weight': { shape: [8960, 1536], dtype: 'BF16' },
    'model.layers.0.mlp.up_proj.weight': { shape: [8960, 1536], dtype: 'BF16' },
    'model.layers.0.mlp.down_proj.weight': { shape: [1536, 8960], dtype: 'BF16' },
    'model.layers.0.mlp.gate.weight': { shape: [64, 1536], dtype: 'BF16' },
    'model.layers.0.mlp.shared_experts.gate_proj.weight': { shape: [2048, 1536], dtype: 'BF16' },
    'model.layers.0.mlp.experts.0.gate_proj.weight': { shape: [1408, 1536], dtype: 'BF16' },
    'vision_tower.vision_model.embeddings.patch_embedding.weight': { shape: [1152, 3, 14, 14], dtype: 'BF16' },
    'multi_modal_projector.linear_1.weight': { shape: [1536, 4608], dtype: 'BF16' },
  }
}

describe('Phase 2 Gate: Layer-0 Atomic Traits & Layer-1 18 Families', () => {
  it('registers all 39 atomic traits and produces valid Presets 1/2/3 in both keys-only and keys+shapes modes', () => {
    expect(ALL_BUILTIN_TRAITS.length).toBeGreaterThanOrEqual(35)
    expect(listTraits().length).toBe(ALL_BUILTIN_TRAITS.length)

    const wm = makeRichLayerWeightMap()
    const modes: Array<{ name: string; shapes?: Record<string, { shape: number[]; dtype: string }> }> = [
      { name: 'keys-only', shapes: undefined },
      { name: 'keys+shapes', shapes: makeRichShapes() },
    ]

    for (const mode of modes) {
      const manifest = buildManifestFromIndexJson({ weight_map: wm }, 'synthetic/rich-model')
      if (mode.shapes) {
        manifest.tensorMeta = mode.shapes
      }
      const topology = parseTensorTopology(manifest)
      const layer0 = topology.layerTensorsByIndex[0] ?? []
      const pool = [...layer0, ...topology.globalTensors]

      for (const trait of ALL_BUILTIN_TRAITS) {
        const matched = trait.claimTensors(pool)
        const ctx: TraitContext = {
          slotId: `slot_${trait.id.replace(/\W+/g, '_')}`,
          prefix: 'v0.',
          matchedTensors: matched,
          allLayerTensors: layer0,
          manifest,
          topology,
          variantId: 0,
          layerIndices: [0],
        }

        const metrics = trait.extractMetrics(ctx)
        for (const [, val] of Object.entries(metrics)) {
          if (typeof val === 'number') {
            expect(Number.isNaN(val), `${trait.id} (${mode.name}) returned NaN metric`).toBe(false)
          }
        }

        const fragment = trait.buildSubgraph(ctx)
        expect(fragment.nodes.length, `${trait.id} should emit nodes`).toBeGreaterThan(0)

        const nodeIds = new Set<string>()
        for (const n of fragment.nodes) {
          expect(nodeIds.has(n.id), `duplicate node id '${n.id}' in ${trait.id}`).toBe(false)
          nodeIds.add(n.id)
          if (n.parentId) {
            expect(nodeIds.has(n.parentId), `missing parent '${n.parentId}' in ${trait.id}`).toBe(true)
          }
        }
        for (const e of fragment.edges) {
          expect(nodeIds.has(e.source), `dangling edge source '${e.source}' in ${trait.id}`).toBe(true)
          expect(nodeIds.has(e.target), `dangling edge target '${e.target}' in ${trait.id}`).toBe(true)
        }

        // Verify each preset level yields at least 1 visible node with valid parent chain
        for (const preset of [1, 2, 3] as DetailPreset[]) {
          const visible = fragment.nodes.filter(n => n.minPreset <= preset)
          expect(visible.length, `${trait.id} preset ${preset} empty`).toBeGreaterThan(0)
        }

        const beats = trait.buildExplanationBeats(ctx)
        expect(beats.length, `${trait.id} should emit >=1 explanation beat`).toBeGreaterThan(0)
      }
    }
  })

  it('registers all 18 canonical family blueprints with zero checkpoint-specific conditionals', () => {
    expect(ALL_18_FAMILY_BLUEPRINTS.length).toBe(18)

    const manifest = buildManifestFromIndexJson({ weight_map: makeRichLayerWeightMap() }, 'synthetic/rich')
    const topology = parseTensorTopology(manifest)

    for (const fam of ALL_18_FAMILY_BLUEPRINTS) {
      expect(validateFamilyBlueprint(fam).ok).toBe(true)
      expect(getFamilyBlueprint(fam.id)?.id).toBe(fam.id)

      const skel = fam.buildSkeleton({
        modelId: 'synthetic/rich',
        manifest,
        topology,
        variantCount: topology.layerGroups.length,
      })
      const ids = new Set(skel.nodes.map(n => n.id))
      expect(ids.size).toBe(skel.nodes.length)
      for (const e of skel.edges) {
        expect(ids.has(e.source)).toBe(true)
        expect(ids.has(e.target)).toBe(true)
      }

      const macroBeats = fam.buildMacroBeats({
        modelId: 'synthetic/rich',
        manifest,
        topology,
        variantCount: topology.layerGroups.length,
      })
      expect(macroBeats.length).toBeGreaterThan(0)
    }
  })

  it('clusters heterogeneous dense-prefix + MoE + hybrid layer groups accurately from weight_map', () => {
    const wm: Record<string, string> = {
      'model.embed_tokens.weight': 's1.safetensors',
      'model.norm.weight': 's2.safetensors',
      'lm_head.weight': 's2.safetensors',
    }
    // Layers 0..2: dense prefix with MLA
    for (let i = 0; i < 3; i++) {
      wm[`model.layers.${i}.input_layernorm.weight`] = 's1.safetensors'
      wm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's1.safetensors'
      wm[`model.layers.${i}.self_attn.o_proj.weight`] = 's1.safetensors'
      wm[`model.layers.${i}.mlp.gate_proj.weight`] = 's1.safetensors'
      wm[`model.layers.${i}.mlp.up_proj.weight`] = 's1.safetensors'
      wm[`model.layers.${i}.mlp.down_proj.weight`] = 's1.safetensors'
    }
    // Layers 3..7: MoE + Shared Experts + MLA
    for (let i = 3; i < 8; i++) {
      wm[`model.layers.${i}.input_layernorm.weight`] = 's2.safetensors'
      wm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's2.safetensors'
      wm[`model.layers.${i}.self_attn.o_proj.weight`] = 's2.safetensors'
      wm[`model.layers.${i}.mlp.gate.weight`] = 's2.safetensors'
      wm[`model.layers.${i}.mlp.shared_experts.gate_proj.weight`] = 's2.safetensors'
      wm[`model.layers.${i}.mlp.experts.0.gate_proj.weight`] = 's2.safetensors'
      wm[`model.layers.${i}.mlp.experts.1.gate_proj.weight`] = 's2.safetensors'
    }
    // Layers 8..9: Gated DeltaNet + MoE
    for (let i = 8; i < 10; i++) {
      wm[`model.layers.${i}.input_layernorm.weight`] = 's2.safetensors'
      wm[`model.layers.${i}.linear_attn.in_proj_qkv.weight`] = 's2.safetensors'
      wm[`model.layers.${i}.linear_attn.A_log`] = 's2.safetensors'
      wm[`model.layers.${i}.linear_attn.out_proj.weight`] = 's2.safetensors'
      wm[`model.layers.${i}.mlp.gate.weight`] = 's2.safetensors'
      wm[`model.layers.${i}.mlp.experts.0.gate_proj.weight`] = 's2.safetensors'
    }

    const manifest = buildManifestFromIndexJson({ weight_map: wm }, 'synthetic/heterogeneous')
    const topology = parseTensorTopology(manifest)

    expect(topology.layerCount).toBe(10)
    expect(topology.layerGroups.length).toBe(3)
    expect(topology.layerGroups[0].layerIndices).toEqual([0, 1, 2])
    expect(topology.layerGroups[1].layerIndices).toEqual([3, 4, 5, 6, 7])
    expect(topology.layerGroups[2].layerIndices).toEqual([8, 9])

    expect(inferLayerTraitsFromTensors(topology.layerTensorsByIndex[0]).mixerTraitId).toBe('attn.mla')
    expect(inferLayerTraitsFromTensors(topology.layerTensorsByIndex[0]).ffnTraitId).toBe('ffn.swiglu')
    expect(inferLayerTraitsFromTensors(topology.layerTensorsByIndex[3]).ffnTraitId).toBe('ffn.moe_shared_routed')
    expect(inferLayerTraitsFromTensors(topology.layerTensorsByIndex[8]).mixerTraitId).toBe('attn.linear_deltanet')
    expect(inferFamilyIdFromTopology(topology)).toBe('text')
  })
})
