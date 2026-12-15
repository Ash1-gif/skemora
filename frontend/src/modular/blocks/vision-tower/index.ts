import type { BlockPlugin } from '../types'
import { detectVisionTower, type VisionTowerDetectedSpec } from './detect'
import { buildVisionTower2D } from './build2d'
import {
  buildVisionTowerFlowStages,
  buildVisionTowerWalkthroughSteps,
  narrateVisionTowerStage,
} from './choreography'

export { detectVisionTower, type VisionTowerDetectedSpec } from './detect'
export { buildVisionNodesList, buildVisionTower2D } from './build2d'
export {
  buildVisionPredictions,
  buildVisionTowerFlowStages,
  buildVisionTowerWalkthroughSteps,
  narrateVisionTowerStage,
} from './choreography'

export const visionTowerBlock: BlockPlugin<VisionTowerDetectedSpec> = {
  id: 'block.vision_tower',
  role: 'vision',
  displayName: 'Vision Transformer Tower (Patchify + 2D RoPE + Bidir Attention)',
  ports: {
    in: ['raw_image_or_video'],
    out: ['vision_hidden_states'],
  },
  noveltyScore: 2,
  motionPrimitives: ['patchify', 'split_heads', 'softmax_select'],
  detect: detectVisionTower,
  build2D: buildVisionTower2D,
  buildFlowStages: buildVisionTowerFlowStages,
  buildWalkthroughSteps: buildVisionTowerWalkthroughSteps,
  narrateStage: narrateVisionTowerStage,
}
