import type { BlockPlugin } from '../types'
import { detectMlp, type MlpDetectedSpec } from './detect'
import { buildMlp2D } from './build2d'
import { buildMlpFlowStages, buildMlpWalkthroughSteps, narrateMlpStage } from './choreography'

export { detectMlp, type MlpDetectedSpec } from './detect'
export { buildMlp2D } from './build2d'
export { buildMlpFlowStages, buildMlpWalkthroughSteps, narrateMlpStage } from './choreography'

export const mlpBlock: BlockPlugin<MlpDetectedSpec> = {
  id: 'block.mlp',
  role: 'ffn',
  displayName: 'Dense Feed-Forward Network (MLP / SwiGLU / GeGLU)',
  ports: {
    in: ['normed_hidden_states'],
    out: ['ffn_output'],
  },
  noveltyScore: 1,
  motionPrimitives: ['residual_add'],
  detect: detectMlp,
  build2D: buildMlp2D,
  buildFlowStages: buildMlpFlowStages,
  buildWalkthroughSteps: buildMlpWalkthroughSteps,
  narrateStage: narrateMlpStage,
}
