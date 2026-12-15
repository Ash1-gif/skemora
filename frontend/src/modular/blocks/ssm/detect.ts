import { deltaAt, type DeltaSpec } from '../../../engine/spec'
import type { BlockDetectContext } from '../types'

export interface SsmDetectedSpec {
  kind: 'gated_deltanet' | 'mamba' | 'rwkv'
  delta: DeltaSpec | null
  hiddenSize: number
  streams: number | null
}

export function detectSsm(ctx: BlockDetectContext): SsmDetectedSpec | null {
  const { spec, layerIdx, role } = ctx
  if (role === 'vision') return null
  const L = layerIdx ?? 0
  const delta = deltaAt(spec, L)
  if (delta) {
    return {
      kind: 'gated_deltanet',
      delta,
      hiddenSize: spec.hidden_size,
      streams: delta.streams ?? null,
    }
  }
  const mt = spec.model_type.toLowerCase()
  const lt = spec.layer_types?.[L]?.toLowerCase() ?? ''
  if (lt === 'full_attention' || lt === 'sliding_attention' || lt === 'attention') {
    return null
  }
  if (mt.includes('mamba') || mt === 'jamba' || lt === 'mamba') {
    return {
      kind: 'mamba',
      delta: null,
      hiddenSize: spec.hidden_size,
      streams: null,
    }
  }
  if (mt.includes('rwkv') || lt === 'rwkv') {
    return {
      kind: 'rwkv',
      delta: null,
      hiddenSize: spec.hidden_size,
      streams: null,
    }
  }
  return null
}
