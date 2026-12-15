/**
 * Declarative Motion Primitives & Scene Choreography Contract (`src/modular/choreography/types.ts`).
 *
 * Bridges 2D Step Cards and 3D WebGL2 animators via ONE typed animation vocabulary.
 * Pure domain contract: zero React, Three.js, visualization/, or API dependencies.
 */
import type { DetailPreset } from '../../engine/semantic/types'

export type MotionPrimitive =
  | 'stream'
  | 'split_heads'
  | 'compress_latent'
  | 'route_topk'
  | 'adaln_modulate'
  | 'skip_bridge'
  | 'ssm_recurrence'
  | 'cross_attend'
  | 'patchify'
  | 'softmax_select'
  | 'norm_scale'
  | 'residual_add'

export type SceneCommand =
  | { type: 'focusBlocks'; blockIds: string[]; dimOthers?: boolean }
  | {
      type: 'animateMotion'
      flowId: string
      primitive: MotionPrimitive
      fromPort?: string
      toPort?: string
      tensorShapeLabel?: string
    }
  | { type: 'setPreset'; preset: DetailPreset }
  | { type: 'switchLayer'; layerIndex: number; towerRole?: 'text' | 'vision' }
  | { type: 'inspectTensors'; tensorNames: string[] }

export interface ChoreographyStep {
  stageId: string
  atlasFlowId: string
  motion: MotionPrimitive
  commands: SceneCommand[]
  noveltyScore?: 1 | 2 | 3
  isSignatureInnovation?: boolean
}
