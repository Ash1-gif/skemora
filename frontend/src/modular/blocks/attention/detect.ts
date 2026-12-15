import { deltaAt, type AttentionKind } from '../../../engine/spec'
import type { BlockDetectContext } from '../types'

export interface AttentionDetectedSpec {
  kind: Exclude<AttentionKind, 'MLA'> | 'MLA'
  numHeads: number
  numKvHeads: number
  headDim: number
  hiddenSize: number
  slidingWindow: number | null
  qkNorm: boolean
  qkNormPerHead: boolean
  qkvFused: boolean
  attentionBias: boolean
  oProjBias: boolean
  attnLogitSoftcapping: number | null
  isCrossLayer: boolean
  isEncoder: boolean
  indexBudget: number | null
}

export function detectAttention(ctx: BlockDetectContext): AttentionDetectedSpec | null {
  const { spec, layerIdx, role } = ctx
  if (!spec.attention) return null
  if (role === 'vision') return null
  if (spec.attention.kind === 'MLA' && spec.attention.mla && role !== 'encoder') {
    return null
  }
  const L = layerIdx ?? 0
  if (deltaAt(spec, L)) return null
  const isCrossLayer =
    spec.modality === 'vlm' &&
    spec.fusion?.strategy === 'cross_attention' &&
    Boolean(spec.fusion.cross_attention_layers.includes(L))
  const isEncoder = spec.modality === 'encoder_only' || role === 'encoder'
  return {
    kind: spec.attention.kind,
    numHeads: spec.attention.num_heads,
    numKvHeads: spec.attention.num_kv_heads,
    headDim: spec.attention.head_dim,
    hiddenSize: spec.hidden_size,
    slidingWindow: spec.attention.sliding_window ?? null,
    qkNorm: Boolean(spec.attention.qk_norm),
    qkNormPerHead: spec.attention.qk_norm_per_head !== false,
    qkvFused: Boolean(spec.attention.qkv_fused),
    attentionBias: Boolean(spec.attention.attention_bias),
    oProjBias: Boolean(spec.attention.o_proj_bias),
    attnLogitSoftcapping: spec.attention.attn_logit_softcapping ?? null,
    isCrossLayer,
    isEncoder,
    indexBudget: spec.delta?.indexBudget ?? null,
  }
}
