import type { BlockPlugin } from '../types'
import { detectSsm, type SsmDetectedSpec } from './detect'
import { buildSsm2D } from './build2d'
import { buildSsmFlowStages, narrateSsmStage } from './choreography'

export { detectSsm, type SsmDetectedSpec } from './detect'
export { buildSsm2D } from './build2d'
export { buildSsmFlowStages, narrateSsmStage } from './choreography'

export const ssmBlock: BlockPlugin<SsmDetectedSpec> = {
  id: 'block.ssm',
  role: 'mixer',
  displayName: 'State-Space / Gated DeltaNet / Recurrent Mixer',
  ports: {
    in: ['normed_hidden_states'],
    out: ['mixer_output'],
  },
  noveltyScore: 3,
  motionPrimitives: ['ssm_recurrence', 'norm_scale'],
  detect: detectSsm,
  build2D: buildSsm2D,
  buildFlowStages: buildSsmFlowStages,
  narrateStage: narrateSsmStage,
}
