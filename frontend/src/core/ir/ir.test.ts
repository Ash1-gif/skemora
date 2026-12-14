import { describe, expect, it } from 'vitest'
import graphSrc from './graph.ts?raw'
import indexSrc from './index.ts?raw'
import patchesSrc from './patches.ts?raw'
import storyboardSrc from './storyboard.ts?raw'
import taxonomySrc from './taxonomy.ts?raw'
import traitsSrc from './traits.ts?raw'
import {
  defineModelRecord,
  validateAtomicTrait,
  validateCuratedModelRecord,
  validateFamilyBlueprint,
  validateModelGraphIR,
  validateStoryboardIR,
  validateSubFamilyRecipe,
  validateUnsupportedModelState,
  type AtomicTrait,
  type FamilyBlueprint,
  type ModelGraphIR,
  type StoryboardIR,
  type SubFamilyRecipe,
  type UnsupportedModelState,
} from './index'

describe('Phase 1 Core IR Contracts (src/core/ir/)', () => {
  it('has zero UI/React/SVG/Three.js imports in src/core/ir modules', () => {
    const sources = [graphSrc, traitsSrc, taxonomySrc, patchesSrc, storyboardSrc, indexSrc]
    expect(sources.every(s => s.length > 0)).toBe(true)
    for (const src of sources) {
      expect(src).not.toMatch(/from\s+['"](?:react|three|@react|.*\/render|.*\/visualization)/)
    }
  })

  it('validates ModelGraphIR and StoryboardIR end-to-end with zero dangling focus IDs', () => {
    const ir: ModelGraphIR = {
      modelId: 'Qwen/Qwen3-0.6B',
      displayName: 'Qwen3 0.6B',
      familyId: 'text',
      subFamilyId: 'text.causal_gqa_qk_norm',
      curationLevel: 'curated',
      config: {
        modelType: 'qwen3',
        architectures: ['Qwen3ForCausalLM'],
        dModel: 1024,
        numLayers: 28,
        numHeads: 16,
        numKvHeads: 8,
        headDim: 128,
        intermediateSize: 3072,
        vocabSize: 151936,
        contextLength: 40960,
        normType: 'rmsnorm',
        normMode: 'pre',
        positional: 'rope',
        activation: 'silu',
        isMoe: false,
      },
      metrics: {
        totalParams: 751600000,
        activeParams: 596000000,
        kvCacheBytesPerToken: 114688,
        ffnExpansionRatio: 3,
        gqaGroupRatio: 2,
      },
      variants: [
        {
          id: 'default',
          label: 'Standard Qwen3 GQA + QK-Norm Layer',
          attentionTraitId: 'attn.gqa',
          ffnTraitId: 'ffn.swiglu',
          normTraitId: 'norm.rmsnorm',
        },
      ],
      layerMap: Array.from({ length: 28 }, () => 0),
      nodes: [
        { id: 'input_tokens', role: 'input', label: 'Tokenized Text', minPreset: 1 },
        { id: 'block.norm1', parentId: 'block', role: 'norm', label: 'RMSNorm 1', minPreset: 1 },
        { id: 'block.attn', parentId: 'block', role: 'attention', label: 'GQA + QK-Norm', minPreset: 1, collapsible: true },
        { id: 'block.ffn', parentId: 'block', role: 'ffn', label: 'SwiGLU FFN', minPreset: 1 },
        { id: 'lm_head', role: 'head', label: 'LM Head', minPreset: 1 },
      ],
      edges: [
        { id: 'e1', source: 'input_tokens', target: 'block.norm1', kind: 'data', minPreset: 1 },
        { id: 'e2', source: 'block.norm1', target: 'block.attn', kind: 'data', tensorShapeLabel: '[B, T, 1024]', minPreset: 1 },
        { id: 'e3', source: 'block.attn', target: 'block.ffn', kind: 'residual', minPreset: 1 },
        { id: 'e4', source: 'block.ffn', target: 'lm_head', kind: 'data', minPreset: 1 },
      ],
      warnings: [],
    }
    expect(validateModelGraphIR(ir)).toEqual({ ok: true, value: ir, errors: [] })

    const sb: StoryboardIR = {
      modelId: ir.modelId,
      totalEstimatedSeconds: 45,
      beats: [
        {
          id: 'intro.overview',
          title: 'Qwen3-0.6B: GQA with Per-Head QK-Norm',
          preset: 1,
          focusNodeIds: ['block.attn'],
          traceEdges: [{ edgeId: 'e2', tensorShapeLabel: '[B, T, 1024]' }],
          narration: '16 query heads share 8 KV groups (2:1 ratio) with RMSNorm on Q and K per head.',
          contrastTag: '-50% KV cache vs MHA',
          importance: 3,
        },
      ],
    }
    const validIds = new Set(ir.nodes.map(n => n.id))
    expect(validateStoryboardIR(sb, validIds)).toEqual({ ok: true, value: sb, errors: [] })

    const brokenSb: StoryboardIR = {
      ...sb,
      beats: [{ ...sb.beats[0], focusNodeIds: ['nonexistent.node'] }],
    }
    const brokenRes = validateStoryboardIR(brokenSb, validIds)
    expect(brokenRes.ok).toBe(false)
    expect(brokenRes.errors[0]).toContain('nonexistent.node')
  })

  it('validates AtomicTrait, FamilyBlueprint, SubFamilyRecipe, CuratedModelRecord, and UnsupportedModelState', () => {
    const trait: AtomicTrait = {
      id: 'attn.gqa',
      category: 'attention',
      displayName: 'Grouped-Query Attention',
      importanceWeight: 3,
      buildSubgraph: ctx => ({
        nodes: [{ id: `${ctx.prefix}attn`, role: 'attention', label: 'GQA', minPreset: 1 }],
        edges: [],
      }),
      computeInsights: () => ({ kvSavingsPct: 75 }),
      buildExplanationBeats: () => [],
    }
    expect(validateAtomicTrait(trait).ok).toBe(true)

    const family: FamilyBlueprint = {
      id: 'text',
      displayName: 'Text Decoder',
      description: 'Autoregressive causal decoder',
      macroLayout: 'vertical_spine',
      requiredSlots: ['attention', 'ffn'],
      optionalSlots: ['norm'],
      buildSkeleton: () => ({ nodes: [], edges: [] }),
      buildMacroBeats: () => [],
    }
    expect(validateFamilyBlueprint(family).ok).toBe(true)

    const recipe: SubFamilyRecipe = {
      id: 'deepseek-v3',
      familyId: 'text',
      displayName: 'DeepSeek V3 MLA + Shared/Routed MoE',
      match: { modelTypes: ['deepseek_v3'], architectures: ['DeepseekV3ForCausalLM'] },
      slots: { attention: 'attn.mla', ffn: 'ffn.moe_shared_routed' },
      configMap: { dModel: 'hidden_size', kvLoraRank: 'kv_lora_rank' },
      tags: ['mla', 'moe'],
    }
    expect(validateSubFamilyRecipe(recipe).ok).toBe(true)

    const curated = defineModelRecord({
      repoIds: ['deepseek-ai/DeepSeek-V3'],
      displayName: 'DeepSeek V3 (671B)',
      extendsSubFamily: 'deepseek-v3',
      curatedSummary: 'MLA + Fine-grained Shared/Routed MoE with aux-loss-free balancing.',
      graphPatches: [
        { op: 'attachTrait', targetNodeId: 'lm_head', placement: 'after', traitId: 'head.mtp', badge: 'MTP' },
        { op: 'annotateNode', targetNodeId: 'block.ffn', badge: 'Aux-Loss-Free' },
      ],
      explanationPatches: [
        { op: 'replaceBeat', beatId: 'intro.overview', patch: { title: '671B Total, 37B Active' } },
        { op: 'setPacing', maxBeats: 16, autoExpandTraitIds: ['attn.mla', 'ffn.moe_shared_routed'] },
      ],
    })
    expect(validateCuratedModelRecord(curated).ok).toBe(true)

    const unsupported: UnsupportedModelState = {
      modelId: 'unknown-org/custom-net',
      status: 'unsupported_out_of_catalog',
      reason: 'Architecture outside supported 18-family taxonomy.',
      rawConfigSummary: { model_type: 'custom_net', hidden_size: 512 },
      closestFamilySuggestions: [{ familyId: 'text', confidence: 0.42, reason: 'Has hidden_size and num_layers' }],
    }
    expect(validateUnsupportedModelState(unsupported).ok).toBe(true)
  })
})
