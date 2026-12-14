/**
 * Layer 0 Positional Encoding Atomic Traits (`src/traits/position.ts`):
 * pos.learned_embed, pos.rope_implicit, pos.decoupled_rope, pos.alibi, pos.relative_bias.
 */
import type { AtomicTrait, GraphNode, TensorPatternSpec } from '../core/ir'
import { claimAnyMatchingTensors, findFirstTensor, fmtDimList, mkBeat, mkPresetSubgraph, toClaimedRefs } from './helpers'

function makePosTrait(spec: {
  id: string
  displayName: string
  importanceWeight: 1 | 2 | 3
  formulaLatex: string
  contrast: string
  tensorPatterns: TensorPatternSpec
}): AtomicTrait {
  return {
    id: spec.id,
    category: 'position',
    displayName: spec.displayName,
    importanceWeight: spec.importanceWeight,
    tensorPatterns: spec.tensorPatterns,
    claimTensors(tensors) {
      return claimAnyMatchingTensors(tensors, [
        ...spec.tensorPatterns.requiredPatterns,
        ...(spec.tensorPatterns.optionalPatterns ?? []),
      ])
    },
    extractMetrics(ctx) {
      const p = findFirstTensor(ctx.matchedTensors, /.*/)
      return {
        maxPositions: p?.shape?.[0] ?? null,
        dim: p?.shape?.[1] ?? null,
        tensorCount: Object.keys(ctx.matchedTensors).length,
      }
    },
    buildSubgraph(ctx) {
      const m = this.extractMetrics(ctx)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const p = findFirstTensor(ctx.matchedTensors, /.*/)
      const rootNode: GraphNode = {
        id: rootId,
        role: 'auxiliary',
        label: spec.displayName,
        sublabel: m.maxPositions ? `L=${m.maxPositions}` : Object.keys(ctx.matchedTensors).length > 0 ? fmtDimList(p?.shape) : 'Parameter-free rotation',
        minPreset: 1,
        collapsible: false,
        formulaLatex: spec.formulaLatex,
        safeTensorPatterns: spec.tensorPatterns.requiredPatterns,
        claimedTensors: toClaimedRefs(ctx.matchedTensors),
      }
      return mkPresetSubgraph(ctx, rootNode, [], [])
    },
    buildExplanationBeats(ctx) {
      const m = this.extractMetrics(ctx)
      const highlightTensors = Object.keys(ctx.matchedTensors).slice(0, 4)
      return [
        mkBeat(ctx, 'overview', {
          title: spec.displayName,
          subtitle: m.maxPositions ? `Max context ${m.maxPositions}` : undefined,
          preset: 3,
          focusNodeIds: [`${ctx.prefix}${ctx.slotId}`],
          formulaLatex: spec.formulaLatex,
          narration: `${spec.contrast}${m.maxPositions ? ` Explicit table supports up to ${m.maxPositions} positions (D=${m.dim ?? '?'}).` : ''}`,
          ...(spec.importanceWeight >= 2
            ? { insightCallout: 'Encodes relative token distances cleanly without exploding absolute position lookup tables.' }
            : {}),
          highlightTensors,
          stageKind: 'rope',
          importance: spec.importanceWeight,
        }),
      ]
    },
  }
}

export const POSITION_TRAITS: AtomicTrait[] = [
  makePosTrait({
    id: 'pos.learned_embed',
    displayName: 'Learned Absolute Position Embeddings',
    importanceWeight: 1,
    formulaLatex: 'h_0 = TokEmbed(x) + PosEmbed[0..S-1]',
    contrast: 'Adds a learned lookup row per absolute token/patch position prior to transformer layers.',
    tensorPatterns: { requiredPatterns: ['(?:position_embeddings|wpe|pos_embed)'] },
  }),
  makePosTrait({
    id: 'pos.rope_implicit',
    displayName: 'Implicit Rotary Position Embeddings (RoPE)',
    importanceWeight: 2,
    formulaLatex: 'q_rot = R(m, theta) q, k_rot = R(n, theta) k',
    contrast: 'Applies parameter-free 2D channel rotations so dot products encode exact relative distances.',
    tensorPatterns: { requiredPatterns: ['rotary_emb\\.inv_freq'], optionalPatterns: ['cos_cached', 'sin_cached'] },
  }),
  makePosTrait({
    id: 'pos.decoupled_rope',
    displayName: 'Decoupled MLA Rotary Keys',
    importanceWeight: 3,
    formulaLatex: 'Q = [q_nope; q_rope], K = [k_nope; RoPE(k_rope)]',
    contrast: 'Separates unrotated latent compression content from a small 64-dim shared rotary subspace.',
    tensorPatterns: { requiredPatterns: ['kv_a_proj_with_mqa'], optionalPatterns: ['q_b_proj'] },
  }),
  makePosTrait({
    id: 'pos.alibi',
    displayName: 'ALiBi Linear Attention Bias',
    importanceWeight: 2,
    formulaLatex: 'AttnScore(i,j) -= m_h * |i - j|',
    contrast: 'Applies head-specific linear distance penalties to attention logits without position tables.',
    tensorPatterns: { requiredPatterns: ['alibi'] },
  }),
  makePosTrait({
    id: 'pos.relative_bias',
    displayName: 'Relative Position Bias Table (T5/DeBERTa)',
    importanceWeight: 2,
    formulaLatex: 'Score += rel_bias[bucket(i - j)]',
    contrast: 'Looks up learned log-bucketed relative offset scalars added directly to pre-softmax scores.',
    tensorPatterns: { requiredPatterns: ['(?:relative_attention_bias|rel_embeddings|pos_proj)'] },
  }),
]
