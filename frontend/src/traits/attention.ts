/**
 * Layer 0 Attention Atomic Traits (`src/traits/attention.ts`):
 * attn.mha, attn.mqa, attn.gqa, attn.mla, attn.sliding_window,
 * attn.cross_attention, attn.linear_deltanet, attn.sparse_nsa.
 */
import type { AtomicTrait, GraphEdge, GraphNode, TensorPatternSpec, TraitContext } from '../core/ir'
import {
  claimAnyMatchingTensors,
  deriveAttentionTensorStats,
  fmtDimList,
  mkBeat,
  mkPresetSubgraph,
  toClaimedRefs,
} from './helpers'

interface AttnVariantSpec {
  id: string
  displayName: string
  importanceWeight: 1 | 2 | 3
  tensorPatterns: TensorPatternSpec
  formulaLatex: string
  mode: 'mha' | 'mqa' | 'gqa' | 'mla' | 'sliding' | 'cross' | 'deltanet' | 'nsa'
}

function makeAttnTrait(spec: AttnVariantSpec): AtomicTrait {
  return {
    id: spec.id,
    category: 'attention',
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
      const s = deriveAttentionTensorStats(ctx.matchedTensors)
      const qkvMode = s.qkvFused ? 'fused' : 'split'
      const ratioLabel = s.gqaRatio ? `${s.gqaRatio}:1` : spec.mode === 'mqa' ? 'N:1' : '1:1'
      return {
        qkvLayout: qkvMode,
        dModel: s.dModel ?? null,
        qProjOut: s.qOut ?? null,
        kProjOut: s.kOut ?? null,
        gqaRatio: ratioLabel,
        kvSavingsPct: spec.mode === 'mla' ? 93.3 : s.kvSavingsPct,
        kvLoraRank: s.kvLoraRank ?? null,
        qLoraRank: s.qLoraRank ?? null,
        hasQkNorm: Boolean(s.qNorm || s.kNorm),
        hasBias: s.hasBias,
        hasFp8: s.hasFp8,
      }
    },
    buildSubgraph(ctx: TraitContext) {
      const s = deriveAttentionTensorStats(ctx.matchedTensors)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const claimed = toClaimedRefs(ctx.matchedTensors)
      const ratioBadge =
        spec.mode === 'mla'
          ? `MLA${s.kvLoraRank ? ` c_KV=${s.kvLoraRank}` : ''}`
          : spec.mode === 'deltanet'
            ? 'O(1) Delta State'
            : s.gqaRatio && s.gqaRatio > 1
              ? `${s.gqaRatio}:1 (-${s.kvSavingsPct}% KV)`
              : spec.displayName

      const badges = [
        ratioBadge,
        ...(s.hasBias ? ['Bias'] : []),
        ...(s.hasFp8 ? ['FP8'] : []),
        ...(s.qNorm || s.kNorm ? ['QK-Norm'] : []),
      ]

      const rootNode: GraphNode = {
        id: rootId,
        role: spec.mode === 'deltanet' ? 'mixer' : 'attention',
        label: spec.displayName,
        sublabel: s.dModel ? `D=${s.dModel} · ${ratioBadge}` : `${claimed.length} tensors · ${ratioBadge}`,
        minPreset: 1,
        collapsible: true,
        tensorIn: s.dModel ? `[B, S, ${s.dModel}]` : '[B, S, D]',
        tensorOut: s.dModel ? `[B, S, ${s.dModel}]` : '[B, S, D]',
        formulaLatex: spec.formulaLatex,
        safeTensorPatterns: spec.tensorPatterns.requiredPatterns,
        claimedTensors: claimed,
        badges,
      }

      const kids: GraphNode[] = []
      const edges: GraphEdge[] = []

      if (spec.mode === 'mla') {
        const kvDown: GraphNode = {
          id: `${rootId}.kv_a`,
          parentId: rootId,
          role: 'attention',
          label: 'KV Down-Proj (c_KV + k_R)',
          sublabel: fmtDimList(s.kvA?.shape),
          minPreset: 2,
        }
        const kvUp: GraphNode = {
          id: `${rootId}.kv_b`,
          parentId: rootId,
          role: 'attention',
          label: 'KV Up-Proj (W_UK, W_UV)',
          sublabel: fmtDimList(s.kvB?.shape),
          minPreset: 3,
        }
        const qComp: GraphNode = {
          id: `${rootId}.q_proj`,
          parentId: rootId,
          role: 'attention',
          label: s.qA ? 'Q LoRA Down/Up' : 'Q Projection',
          sublabel: fmtDimList((s.qA ?? s.q)?.shape),
          minPreset: 2,
        }
        const ropeDec: GraphNode = {
          id: `${rootId}.decoupled_rope`,
          parentId: rootId,
          role: 'activation',
          label: 'Decoupled RoPE & Scores',
          sublabel: 'Concat[k_nope, k_rope]',
          minPreset: 3,
        }
        const oProj: GraphNode = {
          id: `${rootId}.o_proj`,
          parentId: rootId,
          role: 'attention',
          label: 'Output Proj (W_O)',
          sublabel: fmtDimList(s.o?.shape),
          minPreset: 2,
        }
        kids.push(qComp, kvDown, kvUp, ropeDec, oProj)
        edges.push(
          { id: `${rootId}.e1`, source: qComp.id, target: ropeDec.id, kind: 'data', minPreset: 3 },
          { id: `${rootId}.e2`, source: kvDown.id, target: kvUp.id, kind: 'data', minPreset: 3 },
          { id: `${rootId}.e3`, source: kvUp.id, target: oProj.id, kind: 'data', minPreset: 2 }
        )
      } else {
        const qNode: GraphNode = {
          id: `${rootId}.q`,
          parentId: rootId,
          role: 'attention',
          label: s.qkvFused ? 'Fused QKV Projection' : 'Q Projection (W_Q)',
          sublabel: fmtDimList((s.qkvFused ?? s.q)?.shape),
          minPreset: 2,
        }
        const kNode: GraphNode = {
          id: `${rootId}.kv`,
          parentId: rootId,
          role: 'attention',
          label: s.gqaRatio && s.gqaRatio > 1 ? `Shared K/V (${s.gqaRatio}:1)` : 'K / V Projections',
          sublabel: fmtDimList((s.k ?? s.qkvFused)?.shape),
          minPreset: 2,
        }
        const scoresNode: GraphNode = {
          id: `${rootId}.scores`,
          parentId: rootId,
          role: 'activation',
          label:
            spec.mode === 'deltanet'
              ? 'Delta-Rule Recurrent State'
              : spec.mode === 'nsa'
                ? 'Indexed Token Sparse Mask'
                : 'Scaled Dot-Product Softmax',
          sublabel: s.qNorm || s.kNorm ? 'QK-Norm -> RoPE -> Softmax' : 'Q.K^T / sqrt(d_h)',
          minPreset: 3,
        }
        const oNode: GraphNode = {
          id: `${rootId}.o_proj`,
          parentId: rootId,
          role: 'attention',
          label: 'Output Projection (W_O)',
          sublabel: fmtDimList(s.o?.shape),
          minPreset: 2,
        }
        kids.push(qNode, kNode, scoresNode, oNode)
        edges.push(
          { id: `${rootId}.e_qs`, source: qNode.id, target: scoresNode.id, kind: 'data', minPreset: 3 },
          { id: `${rootId}.e_ks`, source: kNode.id, target: scoresNode.id, kind: 'data', minPreset: 3 },
          { id: `${rootId}.e_so`, source: scoresNode.id, target: oNode.id, kind: 'data', minPreset: 3 },
          { id: `${rootId}.e_qo`, source: qNode.id, target: oNode.id, kind: 'data', minPreset: 2 }
        )

        if (s.hasFp8) {
          kids.push({
            id: `${rootId}.fp8_dequant`,
            parentId: rootId,
            role: 'auxiliary',
            label: 'FP8 Block Dequantization',
            sublabel: 'weight_scale_inv',
            minPreset: 3,
          })
        }
      }

      return mkPresetSubgraph(ctx, rootNode, kids, edges)
    },
    buildExplanationBeats(ctx) {
      const m = this.extractMetrics(ctx)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const contrast =
        spec.mode === 'mla'
          ? 'Shrinks KV cache via low-rank joint compression (~93% savings vs MHA).'
          : m.gqaRatio && m.gqaRatio !== '1:1'
            ? `${m.gqaRatio} query-to-KV sharing cuts KV cache by ${m.kvSavingsPct}% vs MHA.`
            : spec.mode === 'deltanet'
              ? 'Fixed-size associative matrix state eliminates O(S) KV growth.'
              : 'Preserves full per-head Key-Value capacity (1:1 Q/KV).'
      return [
        mkBeat(ctx, 'overview', {
          title: spec.displayName,
          preset: spec.importanceWeight === 3 ? 3 : 2,
          focusNodeIds: [rootId],
          formulaLatex: spec.formulaLatex,
          narration: `${spec.displayName} claims ${Object.keys(ctx.matchedTensors).length} tensor keys. ${contrast}`,
          contrastTag: String(m.gqaRatio || spec.displayName),
          importance: spec.importanceWeight,
        }),
      ]
    },
  }
}

export const ATTENTION_TRAITS: AtomicTrait[] = [
  makeAttnTrait({
    id: 'attn.mha',
    displayName: 'Multi-Head Attention (MHA)',
    importanceWeight: 2,
    mode: 'mha',
    formulaLatex: 'Softmax(Q K^T / sqrt(d_h)) V W_O',
    tensorPatterns: {
      requiredPatterns: ['(?:q_proj|q_lin|qkv_proj|c_attn|query_key_value)'],
      optionalPatterns: ['k_proj', 'v_proj', 'o_proj', 'out_proj', 'c_proj', 'Wqkv', 'q_norm', 'k_norm'],
      forbiddenPatterns: ['kv_a_proj_with_mqa', 'linear_attn'],
    },
  }),
  makeAttnTrait({
    id: 'attn.mqa',
    displayName: 'Multi-Query Attention (MQA)',
    importanceWeight: 2,
    mode: 'mqa',
    formulaLatex: 'Softmax(Q_h K_0^T / sqrt(d_h)) V_0 W_O',
    tensorPatterns: {
      requiredPatterns: ['(?:k_proj|query_key_value)', 'o_proj|dense'],
      optionalPatterns: ['q_proj', 'v_proj'],
      forbiddenPatterns: ['kv_a_proj_with_mqa'],
    },
  }),
  makeAttnTrait({
    id: 'attn.gqa',
    displayName: 'Grouped-Query Attention (GQA)',
    importanceWeight: 2,
    mode: 'gqa',
    formulaLatex: 'Q_g K_g^T / sqrt(d_h), g = floor(h / R)',
    tensorPatterns: {
      requiredPatterns: ['(?:q_proj|qkv_proj|Wqkv)', '(?:o_proj|wo)'],
      optionalPatterns: ['k_proj', 'v_proj', 'q_norm', 'k_norm'],
      forbiddenPatterns: ['kv_a_proj_with_mqa', 'linear_attn'],
    },
  }),
  makeAttnTrait({
    id: 'attn.mla',
    displayName: 'Multi-Head Latent Attention (MLA)',
    importanceWeight: 3,
    mode: 'mla',
    formulaLatex: 'c_KV = W_DKV h_t; [K, V] = W_U c_KV',
    tensorPatterns: {
      requiredPatterns: ['kv_a_proj_with_mqa', 'kv_b_proj'],
      optionalPatterns: ['q_proj', 'q_a_proj', 'q_b_proj', 'o_proj', 'kv_a_layernorm', 'q_a_layernorm'],
    },
  }),
  makeAttnTrait({
    id: 'attn.sliding_window',
    displayName: 'Sliding-Window Local Attention',
    importanceWeight: 2,
    mode: 'sliding',
    formulaLatex: 'Mask_{i,j} = 1 iff 0 <= i - j < W',
    tensorPatterns: {
      requiredPatterns: ['(?:q_proj|Wqkv)', '(?:o_proj|Wo)'],
      optionalPatterns: ['k_proj', 'v_proj', 'q_norm', 'k_norm'],
    },
  }),
  makeAttnTrait({
    id: 'attn.cross_attention',
    displayName: 'Encoder-Conditioned Cross-Attention',
    importanceWeight: 3,
    mode: 'cross',
    formulaLatex: 'CrossAttn(Q_dec, K_enc, V_enc)',
    tensorPatterns: {
      requiredPatterns: ['(?:cross_attn|encoder_attn|EncDecAttention|attn2)'],
      optionalPatterns: ['q_proj', 'k_proj', 'v_proj', 'o_proj', 'cross_attn_attn_gate'],
    },
  }),
  makeAttnTrait({
    id: 'attn.linear_deltanet',
    displayName: 'Gated DeltaNet Linear Attention',
    importanceWeight: 3,
    mode: 'deltanet',
    formulaLatex: 'S_t = alpha_t S_{t-1}(I - beta_t k_t k_t^T) + beta_t v_t k_t^T',
    tensorPatterns: {
      requiredPatterns: ['(?:linear_attn|gated_delta)'],
      optionalPatterns: ['in_proj_qkvz', 'in_proj_ba', 'conv1d', 'A_log', 'dt_bias', 'out_proj'],
    },
  }),
  makeAttnTrait({
    id: 'attn.sparse_nsa',
    displayName: 'Native Sparse / Indexed Attention (NSA)',
    importanceWeight: 3,
    mode: 'nsa',
    formulaLatex: 'I_t = TopK(Indexer(Q_t, K_{<=t}), B)',
    tensorPatterns: {
      requiredPatterns: ['indexer'],
      optionalPatterns: ['wq_b', 'wk', 'weights_proj', 'k_norm'],
    },
  }),
]
