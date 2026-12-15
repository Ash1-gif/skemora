import { isLayerMoe } from '../../../engine/spec'
import type { BlockDetectContext } from '../types'

export interface MlpDetectedSpec {
  hiddenSize: number
  intermediateSize: number
  activation: string
  isGated: boolean
  mlpBias: boolean
}

export function detectMlp(ctx: BlockDetectContext): MlpDetectedSpec | null {
  const { spec, layerIdx, role } = ctx
  if (role === 'vision') return null
  const L = layerIdx ?? 0
  if (spec.moe && spec.moe.num_experts > 1 && isLayerMoe(spec, L)) {
    return null
  }
  return {
    hiddenSize: spec.hidden_size,
    intermediateSize: spec.intermediate_size,
    activation: spec.activation || (spec.is_gated_mlp !== false ? 'silu' : 'gelu'),
    isGated: spec.is_gated_mlp !== false,
    mlpBias: Boolean(spec.mlp_bias),
  }
}
