import { deltaAt } from '../../../engine/spec'
import type { BlockDetectContext } from '../types'

export interface NormDetectedSpec {
  normType: string
  normMode: 'pre' | 'post' | 'sandwich' | 'parallel'
  normLabelBase: string
  hiddenSize: number
  parallelNorms: 1 | 2
  deltaStreams: number | null
}

export function detectNorm(ctx: BlockDetectContext): NormDetectedSpec | null {
  const { spec, layerIdx } = ctx
  if (!spec.norm_type) return null
  const delta = deltaAt(spec, layerIdx ?? 0)
  return {
    normType: spec.norm_type,
    normMode: spec.norm_mode,
    normLabelBase: spec.norm_type === 'layernorm' ? 'LayerNorm' : 'RMSNorm',
    hiddenSize: spec.hidden_size,
    parallelNorms: spec.parallel_norms === 2 ? 2 : 1,
    deltaStreams: delta?.streams ?? null,
  }
}
