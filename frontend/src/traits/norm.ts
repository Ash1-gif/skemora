/**
 * Layer 0 Normalization Traits (`src/traits/norm.ts`):
 * norm.layernorm, norm.rmsnorm, norm.qk_norm, norm.sandwich_norm, norm.adaln.
 */
import type { AtomicTrait, GraphNode, TensorPatternSpec } from '../core/ir'
import { claimAnyMatchingTensors, findFirstTensor, fmtDimList, mkBeat, mkPresetSubgraph, toClaimedRefs } from './helpers'

function makeNormTrait(spec: {
  id: string
  displayName: string
  importanceWeight: 1 | 2 | 3
  formulaLatex: string
  tensorPatterns: TensorPatternSpec
  contrast: string
}): AtomicTrait {
  return {
    id: spec.id,
    category: 'norm',
    displayName: spec.displayName,
    importanceWeight: spec.importanceWeight,
    tensorPatterns: spec.tensorPatterns,
    claimTensors(tensors) {
      return claimAnyMatchingTensors(
        tensors,
        [...spec.tensorPatterns.requiredPatterns, ...(spec.tensorPatterns.optionalPatterns ?? [])],
        spec.tensorPatterns.forbiddenPatterns ?? []
      )
    },
    extractMetrics(ctx) {
      const n = findFirstTensor(ctx.matchedTensors, /norm|ln_|layernorm|adaln/i)
      const dModel = n?.shape ? (n.shape.length >= 2 ? n.shape[1] : n.shape[0]) : null
      return {
        dModel: dModel ?? null,
        hasBias: Object.values(ctx.matchedTensors).some(t => t.relativeKey.endsWith('.bias')),
        tensorCount: Object.keys(ctx.matchedTensors).length,
      }
    },
    buildSubgraph(ctx) {
      const m = this.extractMetrics(ctx)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const claimed = toClaimedRefs(ctx.matchedTensors)
      const n = findFirstTensor(ctx.matchedTensors, /.*/)
      const rootNode: GraphNode = {
        id: rootId,
        role: 'norm',
        label: spec.displayName,
        sublabel: m.dModel ? `D=${m.dModel}` : `${claimed.length} norm tensors`,
        minPreset: 1,
        collapsible: false,
        formulaLatex: spec.formulaLatex,
        safeTensorPatterns: spec.tensorPatterns.requiredPatterns,
        claimedTensors: claimed,
        badges: m.hasBias ? ['gamma + beta'] : ['gain-only'],
      }
      const statOp: GraphNode = {
        id: `${rootId}.stats`,
        parentId: rootId,
        role: 'activation',
        label: `${spec.displayName} Scale Weights`,
        sublabel: fmtDimList(n?.shape),
        minPreset: 3,
      }
      return mkPresetSubgraph(ctx, rootNode, [statOp], [])
    },
    buildExplanationBeats(ctx) {
      const m = this.extractMetrics(ctx)
      const highlightTensors = Object.keys(ctx.matchedTensors).slice(0, 4)
      return [
        mkBeat(ctx, 'overview', {
          title: spec.displayName,
          subtitle: m.dModel ? `Dim ${m.dModel}` : undefined,
          preset: spec.importanceWeight === 3 ? 3 : 2,
          focusNodeIds: [`${ctx.prefix}${ctx.slotId}`],
          formulaLatex: spec.formulaLatex,
          narration: `${spec.contrast}${m.dModel ? ` Normalizes across ${m.dModel}-dim vectors (${m.hasBias ? 'gamma + beta' : 'gain-only'}).` : ''}`,
          ...(spec.importanceWeight >= 2
            ? {
                insightCallout:
                  spec.id === 'norm.qk_norm'
                    ? 'Clamps Q/K vector magnitudes before dot-product attention so logits never overflow in FP8/BF16.'
                    : 'Stabilizes activation variance across deep residual stacks without shifting mean.',
              }
            : {}),
          highlightTensors,
          stageKind: 'norm',
          importance: spec.importanceWeight,
        }),
      ]
    },
  }
}

export const NORM_TRAITS: AtomicTrait[] = [
  makeNormTrait({
    id: 'norm.layernorm',
    displayName: 'LayerNorm (gamma + beta)',
    importanceWeight: 1,
    formulaLatex: 'gamma * (x - mu) / sqrt(sigma^2 + eps) + beta',
    tensorPatterns: { requiredPatterns: ['(?:ln_1|ln_2|LayerNorm|norm1|norm2)'], optionalPatterns: ['input_layernorm', 'post_attention_layernorm'] },
    contrast: 'Centers and scales per-token features using mean subtraction plus learned gain (gamma) and shift (beta).',
  }),
  makeNormTrait({
    id: 'norm.rmsnorm',
    displayName: 'Pre-RMSNorm Stabilization',
    importanceWeight: 1,
    formulaLatex: 'gamma * x / sqrt(mean(x^2) + eps)',
    tensorPatterns: { requiredPatterns: ['(?:input_layernorm|post_attention_layernorm|attn_norm|ffn_norm)'], optionalPatterns: ['pre_feedforward_layernorm', 'norm'] },
    contrast: 'Skips mean centering and bias terms, rescaling strictly by RMS across hidden width.',
  }),
  makeNormTrait({
    id: 'norm.qk_norm',
    displayName: 'Per-Head QK-Norm',
    importanceWeight: 3,
    formulaLatex: 'Q_hat = RMSNorm(Q), K_hat = RMSNorm(K)',
    tensorPatterns: { requiredPatterns: ['q_norm', 'k_norm'] },
    contrast: 'Normalizes Queries and Keys along d_head prior to dot-product scores, curbing attention entropy collapse.',
  }),
  makeNormTrait({
    id: 'norm.sandwich_norm',
    displayName: '4-Norm Sandwich Stabilization',
    importanceWeight: 2,
    formulaLatex: 'x + PostNorm(SubLayer(PreNorm(x)))',
    tensorPatterns: { requiredPatterns: ['post_feedforward_layernorm', 'pre_feedforward_layernorm'], optionalPatterns: ['input_layernorm', 'post_attention_layernorm'] },
    contrast: 'Wraps both Attention and FFN branches with Pre- and Post-RMSNorm scaling to bound residual growth.',
  }),
  makeNormTrait({
    id: 'norm.adaln',
    displayName: 'AdaLN-Zero Timestep Modulation',
    importanceWeight: 3,
    formulaLatex: 'y = x + alpha(t) * Sub(gamma(t) * LN(x) + beta(t))',
    tensorPatterns: { requiredPatterns: ['(?:norm1\\.linear|adaln|time_text_embed)'], optionalPatterns: ['norm2.linear', 'scale_shift_table'] },
    contrast: 'Conditions every layer Dynamically with zero-initialized shift, scale, and gate vectors predicted from timestep t.',
  }),
]
