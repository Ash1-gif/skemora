import type { VisionSpec } from '../../../engine/spec'
import type { BlockDetectContext } from '../types'

export interface VisionTowerDetectedSpec {
  vision: VisionSpec
  hiddenSize: number
  intermediateSize: number
  numLayers: number
  numHeads: number
  numKvHeads: number
  headDim: number
  patchSize: number | null
  numChannels: number
  isStandalone: boolean
}

export function detectVisionTower(ctx: BlockDetectContext): VisionTowerDetectedSpec | null {
  const { spec, role } = ctx
  if (!spec.vision) return null
  if (role && role !== 'vision') return null
  const v = spec.vision
  return {
    vision: v,
    hiddenSize: v.hidden_size,
    intermediateSize: v.intermediate_size,
    numLayers: v.num_layers,
    numHeads: v.attention.num_heads,
    numKvHeads: v.attention.num_kv_heads,
    headDim: v.attention.head_dim,
    patchSize: v.patch_size ?? null,
    numChannels: v.num_channels,
    isStandalone: spec.modality === 'vision',
  }
}
