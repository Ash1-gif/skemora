import type { ArchSpec, MLAConfig } from '../../../engine/spec'
import type { BlockDetectContext } from '../types'

export interface MlaDetectedSpec {
  mla: MLAConfig
  numHeads: number
  numKvHeads: number
  headDim: number
  hiddenSize: number
  qkNorm: boolean
  isLatentCache: boolean
  qkFullHeadDim: number
}

export function detectMla(ctx: BlockDetectContext): MlaDetectedSpec | null {
  const { spec } = ctx
  if (spec.attention?.kind !== 'MLA' || !spec.attention.mla) return null
  const mla = spec.attention.mla
  return {
    mla,
    numHeads: spec.attention.num_heads,
    numKvHeads: spec.attention.num_kv_heads,
    headDim: spec.attention.head_dim,
    hiddenSize: spec.hidden_size,
    qkNorm: Boolean(spec.attention.qk_norm),
    isLatentCache: true,
    qkFullHeadDim: mla.qk_nope_head_dim + mla.qk_rope_head_dim,
  }
}

export function computeMlaKvSavings(_spec: ArchSpec, detected: MlaDetectedSpec): {
  cachedDimsPerLayer: number
  standardMhaDimsPerLayer: number
  ratioText: string
} {
  const cachedDimsPerLayer = detected.mla.kv_lora_rank + detected.mla.qk_rope_head_dim
  const standardMhaDimsPerLayer = Math.max(
    1,
    detected.numHeads * (detected.mla.qk_nope_head_dim + detected.mla.v_head_dim),
  )
  const ratio = standardMhaDimsPerLayer / Math.max(1, cachedDimsPerLayer)
  const ratioText = `${ratio.toFixed(1)}x smaller than ${detected.numHeads}-head standard KV`
  return {
    cachedDimsPerLayer,
    standardMhaDimsPerLayer,
    ratioText,
  }
}
