import type { BlockPlugin } from '../types'
import { detectMoe, type MoeDetectedSpec } from './detect'
import { buildMoe2D } from './build2d'
import {
  buildMoeFlowStages,
  buildMoeWalkthroughSteps,
  narrateMoeStage,
} from './choreography'

export { detectMoe, computeMoeSparsityStats, isMoeWarmupDenseLayer, type MoeDetectedSpec } from './detect'
export { buildMoe2D } from './build2d'
export {
  buildMoeFlowStages,
  buildMoeRoutingForSpec,
  buildMoeWalkthroughSteps,
  narrateMoeStage,
} from './choreography'

export const moeBlock: BlockPlugin<MoeDetectedSpec> = {
  id: 'block.moe',
  role: 'ffn',
  displayName: 'Sparse / Shared+Routed Mixture of Experts (MoE)',
  ports: {
    in: ['normed_hidden_states'],
    out: ['ffn_output'],
  },
  noveltyScore: 3,
  motionPrimitives: ['route_topk', 'residual_add'],
  detect: detectMoe,
  build2D: buildMoe2D,
  buildFlowStages: buildMoeFlowStages,
  buildWalkthroughSteps: buildMoeWalkthroughSteps,
  narrateStage: narrateMoeStage,
}
