import type { FusionSpec, ProjectorSpec, VisionSpec } from '../../../engine/spec'
import type { BlockDetectContext } from '../types'

export interface ProjectorDetectedSpec {
  projector: ProjectorSpec | null
  vision: VisionSpec | null
  fusion: FusionSpec | null
  hiddenSize: number
}

export function detectProjector(ctx: BlockDetectContext): ProjectorDetectedSpec | null {
  const { spec, role } = ctx
  if (role === 'vision') return null
  if (!spec.projector && !spec.fusion) return null
  return {
    projector: spec.projector ?? null,
    vision: spec.vision ?? null,
    fusion: spec.fusion ?? null,
    hiddenSize: spec.hidden_size,
  }
}
