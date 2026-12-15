import type { BlockPlugin } from '../types'
import { detectSpecialized, type SpecializedDetectedSpec } from './detect'
import { buildSpecialized2D } from './build2d'
import { SPECIALIZED_BLUEPRINTS, narrateSpecializedStage } from './choreography'

export {
  detectSpecialized,
  inferSpecializedComponentKind,
  type SpecializedBlueprintKind,
  type SpecializedDetectedSpec,
} from './detect'
export { buildSpecialized2D } from './build2d'
export { SPECIALIZED_BLUEPRINTS, narrateSpecializedStage } from './choreography'

export const specializedBlock: BlockPlugin<SpecializedDetectedSpec> = {
  id: 'block.specialized',
  role: 'domain',
  displayName: 'Domain-Specialized Operators (Graph, Spatial 3D, Bio/Sci, Tabular, Time Series, World/Action)',
  ports: {
    in: ['domain_structured_input'],
    out: ['domain_predictions_or_rollout'],
  },
  noveltyScore: 2,
  motionPrimitives: ['ssm_recurrence', 'cross_attend'],
  detect: detectSpecialized,
  build2D: buildSpecialized2D,
  narrateStage: narrateSpecializedStage,
  composableBlueprints: SPECIALIZED_BLUEPRINTS,
}
