import { describe, expect, it } from 'vitest'
import graphSrc from './graph.ts?raw'
import indexSrc from './index.ts?raw'
import manifestSrc from './manifest.ts?raw'
import patchesSrc from './patches.ts?raw'
import storyboardSrc from './storyboard.ts?raw'
import taxonomySrc from './taxonomy.ts?raw'
import topologySrc from './topology.ts?raw'
import traitsSrc from './traits.ts?raw'
import {
  defineModelRecord,
  validateAtomicTrait,
  validateCuratedModelRecord,
  validateFamilyBlueprint,
  validateModelGraphIR,
  validateSafeTensorsManifest,
  validateStoryboardIR,
  validateSubFamilyRecipe,
  validateUnsupportedModelState,
  type AtomicTrait,
  type FamilyBlueprint,
  type ModelGraphIR,
  type SafeTensorsManifest,
  type StoryboardIR,
  type SubFamilyRecipe,
  type UnsupportedModelState,
} from './index'

describe('SafeTensors-first Core IR Contracts (src/core/ir/)', () => {
  it('has zero UI/React/SVG/Three.js or config.json dependencies in src/core/ir modules', () => {
    const sources = [graphSrc, manifestSrc, topologySrc, traitsSrc, taxonomySrc, patchesSrc, storyboardSrc, indexSrc]
    expect(sources.every(s => s.length > 0)).toBe(true)
    for (const src of sources) {
      const codeOnly = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')
      expect(codeOnly).not.toMatch(/from\s+['"](?:react|three|@react|.*\/render|.*\/visualization)/)
      expect(codeOnly).not.toMatch(/\bconfig\.json\b|\bNormalizedConfig\b|\bconfigMap\b/)
    }
  })

  it('validates SafeTensorsManifest, ModelGraphIR, and StoryboardIR end-to-end', () => {
    const manifest: SafeTensorsManifest = {
      modelId: 'Qwen/Qwen2.5-1.5B-Instruct',
      source: 'single_header',
      weightMap: {
        'model.embed_tokens.weight': 'model.safetensors',
        'model.layers.0.input_layernorm.weight': 'model.safetensors',
        'model.layers.0.self_attn.q_proj.weight': 'model.safetensors',
        'model.layers.0.self_attn.k_proj.weight': 'model.safetensors',
        'model.layers.0.self_attn.v_proj.weight': 'model.safetensors',
        'model.layers.0.self_attn.o_proj.weight': 'model.safetensors',
        'model.layers.0.mlp.gate_proj.weight': 'model.safetensors',
        'model.layers.0.mlp.up_proj.weight': 'model.safetensors',
        'model.layers.0.mlp.down_proj.weight': 'model.safetensors',
        'model.norm.weight': 'model.safetensors',
      },
      tensorMeta: {
        'model.embed_tokens.weight': { shape: [151936, 1536], dtype: 'BF16' },
        'model.layers.0.self_attn.q_proj.weight': { shape: [1536, 1536], dtype: 'BF16' },
        'model.layers.0.self_attn.k_proj.weight': { shape: [256, 1536], dtype: 'BF16' },
      },
    }
    expect(validateSafeTensorsManifest(manifest).ok).toBe(true)

    const ir: ModelGraphIR = {
      modelId: 'Qwen/Qwen2.5-1.5B-Instruct',
      displayName: 'Qwen2.5 1.5B Instruct',
      familyId: 'text',
      subFamilyId: 'qwen2_gqa',
      curationLevel: 'curated',
      manifestSource: 'single_header',
      metrics: {
        totalParams: 1543714304,
        activeParams: 1543714304,
        dModel: 1536,
        numLayers: 28,
        numHeads: 12,
        numKvHeads: 2,
        headDim: 128,
        intermediateSize: 8960,
        vocabSize: 151936,
        ffnExpansionRatio: 5.83,
        gqaGroupRatio: 6,
      },
      variants: [
        {
          id: 'main',
          label: 'GQA + SwiGLU Decoder Layers (0-27)',
          layerIndices: Array.from({ length: 28 }, (_, i) => i),
          slotTraits: { norm: 'norm.rmsnorm', attention: 'attn.gqa', ffn: 'ffn.swiglu' },
        },
      ],
      layerMap: Array.from({ length: 28 }, () => 0),
      nodes: [
        { id: 'input_tokens', role: 'input', label: 'Tokenized Text', minPreset: 1 },
        { id: 'block.norm1', parentId: 'block', role: 'norm', label: 'RMSNorm 1', minPreset: 1 },
        { id: 'block.attn', parentId: 'block', role: 'attention', label: 'GQA (6:1)', minPreset: 1, collapsible: true },
        { id: 'block.ffn', parentId: 'block', role: 'ffn', label: 'SwiGLU FFN', minPreset: 1 },
        { id: 'lm_head', role: 'head', label: 'Tied LM Head', minPreset: 1 },
      ],
      edges: [
        { id: 'e1', source: 'input_tokens', target: 'block.norm1', kind: 'data', minPreset: 1 },
        { id: 'e2', source: 'block.norm1', target: 'block.attn', kind: 'data', tensorShapeLabel: '[B, T, 1536]', minPreset: 1 },
        { id: 'e3', source: 'block.attn', target: 'block.ffn', kind: 'residual', minPreset: 1 },
        { id: 'e4', source: 'block.ffn', target: 'lm_head', kind: 'data', minPreset: 1 },
      ],
      claimedTensors: Object.keys(manifest.weightMap),
      unmappedTensors: [],
      tensorCoveragePct: 100,
      warnings: [],
    }
    expect(validateModelGraphIR(ir)).toEqual({ ok: true, value: ir, errors: [] })

    const sb: StoryboardIR = {
      modelId: ir.modelId,
      totalEstimatedSeconds: 40,
      beats: [
        {
          id: 'intro.overview',
          title: 'Qwen2.5-1.5B: 6:1 GQA Ratio Derived Directly from SafeTensors',
          preset: 1,
          focusNodeIds: ['block.attn'],
          traceEdges: [{ edgeId: 'e2', tensorShapeLabel: '[B, T, 1536]' }],
          narration: 'q_proj [1536, 1536] vs k_proj [256, 1536] reveals 6:1 GQA compression (-83.3% KV cache).',
          contrastTag: '-83.3% KV cache vs MHA',
          importance: 3,
        },
      ],
    }
    const validIds = new Set(ir.nodes.map(n => n.id))
    expect(validateStoryboardIR(sb, validIds)).toEqual({ ok: true, value: sb, errors: [] })
  })

  it('validates AtomicTrait, FamilyBlueprint, SubFamilyRecipe, CuratedModelRecord, and UnsupportedModelState', () => {
    const trait: AtomicTrait = {
      id: 'attn.gqa',
      category: 'attention',
      displayName: 'Grouped-Query Attention',
      importanceWeight: 2,
      tensorPatterns: {
        requiredPatterns: ['q_proj', 'k_proj', 'v_proj', 'o_proj'],
      },
      claimTensors: tensors => Object.fromEntries(tensors.map(t => [t.relativeKey, t])),
      buildSubgraph: ctx => ({
        nodes: [{ id: `${ctx.prefix}attn`, role: 'attention', label: 'GQA', minPreset: 1 }],
        edges: [],
      }),
      extractMetrics: () => ({ gqaRatio: 6 }),
      buildExplanationBeats: () => [],
    }
    expect(validateAtomicTrait(trait).ok).toBe(true)

    const family: FamilyBlueprint = {
      id: 'text',
      displayName: 'Text Decoder',
      description: 'Autoregressive causal decoder',
      macroLayout: 'vertical_spine',
      requiredSlots: ['attention', 'ffn'],
      optionalSlots: ['norm', 'position'],
      buildSkeleton: () => ({ nodes: [], edges: [] }),
      buildMacroBeats: () => [],
    }
    expect(validateFamilyBlueprint(family).ok).toBe(true)

    const recipe: SubFamilyRecipe = {
      id: 'deepseek-v3',
      familyId: 'text',
      displayName: 'DeepSeek V3 MLA + Shared/Routed MoE',
      tensorMatch: {
        requiredPatterns: ['kv_a_proj_with_mqa', 'kv_b_proj'],
        optionalPatterns: ['shared_experts'],
        layerPrefixPatterns: ['^model\\.layers\\.(\\d+)\\.'],
      },
      variantSlots: {
        dense_prefix: { norm: 'norm.rmsnorm', attention: 'attn.mla', ffn: 'ffn.swiglu' },
        main: { norm: 'norm.rmsnorm', attention: 'attn.mla', ffn: 'ffn.moe_shared_routed' },
      },
      tags: ['mla', 'moe', 'fp8'],
    }
    expect(validateSubFamilyRecipe(recipe).ok).toBe(true)

    const curated = defineModelRecord({
      repoIds: ['deepseek-ai/DeepSeek-V3'],
      displayName: 'DeepSeek V3 (671B)',
      extendsSubFamily: 'deepseek-v3',
      curatedSummary: 'MLA + Fine-grained Shared/Routed MoE with aux-loss-free balancing.',
      graphPatches: [
        { op: 'attachTrait', targetNodeId: 'head', placement: 'after', traitId: 'head.mtp', badge: 'MTP' },
        { op: 'overrideVariantLabels', labels: { '0': 'Dense Warmup Layers (0-2)', '1': 'Shared+Routed MoE Backbone (3-60)' } },
      ],
      explanationPatches: [
        { op: 'replaceBeat', beatId: 'intro.overview', patch: { title: '671B Total, 37B Active' } },
      ],
    })
    expect(validateCuratedModelRecord(curated).ok).toBe(true)

    const unsupported: UnsupportedModelState = {
      modelId: 'unknown-org/custom-net',
      status: 'unsupported',
      reason: 'Tensor topology does not match the bounded 18-family taxonomy.',
      tensorSummary: { totalTensors: 12, totalSizeBytes: null, hasShapes: false, topPrefixes: ['custom_net'] },
      detectedLayerCount: 0,
      sampleKeys: ['custom_net.block.0.weight'],
      closestFamilyId: 'text',
    }
    expect(validateUnsupportedModelState(unsupported).ok).toBe(true)
  })
})
