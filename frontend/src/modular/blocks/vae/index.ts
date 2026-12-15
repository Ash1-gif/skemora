import type { BlockPlugin } from '../types'
import { detectVae, type VaeDetectedSpec } from './detect'
import { buildVae2D } from './build2d'
import { VAE_BLUEPRINTS, narrateVaeStage } from './choreography'

export {
  computeVaeDownsampleFactor,
  detectVae,
  inferVaeComponentKind,
  type VaeDetectedSpec,
} from './detect'
export { buildVae2D } from './build2d'
export { VAE_BLUEPRINTS, narrateVaeStage } from './choreography'

export const vaeBlock: BlockPlugin<VaeDetectedSpec> = {
  id: 'block.vae',
  role: 'codec',
  displayName: 'Latent VAE Encoder & Decoder',
  ports: {
    in: ['pixels_or_latents'],
    out: ['latents_or_pixels'],
  },
  noveltyScore: 2,
  motionPrimitives: ['patchify', 'norm_scale'],
  detect: detectVae,
  build2D: buildVae2D,
  narrateStage: narrateVaeStage,
  composableBlueprints: VAE_BLUEPRINTS,
}
