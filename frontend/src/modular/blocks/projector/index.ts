import type { BlockPlugin } from '../types'
import { detectProjector, type ProjectorDetectedSpec } from './detect'
import { buildProjector2D } from './build2d'
import {
  buildProjectorFlowStages,
  buildProjectorWalkthroughSteps,
  narrateProjectorStage,
} from './choreography'

export { detectProjector, type ProjectorDetectedSpec } from './detect'
export { buildMmFusion2D, buildProjector2D } from './build2d'
export {
  buildProjectorFlowStages,
  buildProjectorWalkthroughSteps,
  buildVlmFusionFlowStages,
  narrateProjectorStage,
} from './choreography'

export const projectorBlock: BlockPlugin<ProjectorDetectedSpec> = {
  id: 'block.projector',
  role: 'projector',
  displayName: 'Multimodal Projector & Visual-Text Token Fusion',
  ports: {
    in: ['vision_hidden_states'],
    out: ['projected_vision_tokens', 'fused_stream'],
  },
  noveltyScore: 2,
  motionPrimitives: ['skip_bridge', 'cross_attend'],
  detect: detectProjector,
  build2D: buildProjector2D,
  buildFlowStages: buildProjectorFlowStages,
  buildWalkthroughSteps: buildProjectorWalkthroughSteps,
  narrateStage: narrateProjectorStage,
}
