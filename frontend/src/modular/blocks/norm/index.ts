import type { BlockPlugin } from '../types'
import { detectNorm, type NormDetectedSpec } from './detect'
import { buildNorm2D } from './build2d'
import { buildNormStage, narrateNormStage } from './choreography'

export { detectNorm, type NormDetectedSpec } from './detect'
export { assembleNormedBlockChildren, buildNorm2D, buildNormNode, type NormNodeOpts } from './build2d'
export { buildNormStage, narrateNormStage } from './choreography'

export const normBlock: BlockPlugin<NormDetectedSpec> = {
  id: 'block.norm',
  role: 'norm',
  displayName: 'Normalization & Residual Highway (RMSNorm / LayerNorm / Sandwich)',
  ports: {
    in: ['residual_stream'],
    out: ['normed_hidden_states'],
  },
  noveltyScore: 1,
  motionPrimitives: ['norm_scale', 'residual_add'],
  detect: detectNorm,
  build2D: buildNorm2D,
  narrateStage: narrateNormStage,
}

export { buildNormStage as buildNormFlowStage }
