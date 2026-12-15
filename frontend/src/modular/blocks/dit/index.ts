import type { BlockPlugin } from '../types'
import { detectDit, type DitDetectedSpec } from './detect'
import { buildDit2D } from './build2d'
import { DIT_BLUEPRINTS, narrateDitStage } from './choreography'

export {
  detectDit,
  inferDitComponentKind,
  type DitBlueprintKind,
  type DitDetectedSpec,
} from './detect'
export { buildDit2D } from './build2d'
export { DIT_BLUEPRINTS, narrateDitStage } from './choreography'

export const ditBlock: BlockPlugin<DitDetectedSpec> = {
  id: 'block.dit',
  role: 'domain',
  displayName: 'Diffusion Transformer (DiT / MMDiT + AdaLN-Zero)',
  ports: {
    in: ['noisy_latent_patches', 'timestep_conditioning'],
    out: ['velocity_or_noise_pred'],
  },
  noveltyScore: 2,
  motionPrimitives: ['adaln_modulate', 'patchify', 'softmax_select'],
  detect: detectDit,
  build2D: buildDit2D,
  narrateStage: narrateDitStage,
  composableBlueprints: DIT_BLUEPRINTS,
}
