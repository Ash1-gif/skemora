import type { BlockPlugin } from '../types'
import { detectMla, type MlaDetectedSpec } from './detect'
import { buildMla2D } from './build2d'
import { buildMlaFlowStages, buildMlaWalkthroughSteps, narrateMlaStage } from './choreography'

export { detectMla, computeMlaKvSavings, type MlaDetectedSpec } from './detect'
export { buildMla2D } from './build2d'
export { buildMlaFlowStages, buildMlaWalkthroughSteps, narrateMlaStage } from './choreography'

export const mlaBlock: BlockPlugin<MlaDetectedSpec> = {
  id: 'block.mla',
  role: 'attention',
  displayName: 'Multi-Head Latent Attention (MLA)',
  ports: {
    in: ['hidden_states'],
    out: ['attn_output'],
  },
  noveltyScore: 3,
  motionPrimitives: ['compress_latent', 'split_heads', 'softmax_select'],
  detect: detectMla,
  build2D: buildMla2D,
  buildFlowStages: buildMlaFlowStages,
  buildWalkthroughSteps: buildMlaWalkthroughSteps,
  narrateStage: narrateMlaStage,
}
