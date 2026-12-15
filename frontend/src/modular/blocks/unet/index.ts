import type { BlockPlugin } from '../types'
import { detectUnet, type UnetDetectedSpec } from './detect'
import { buildUnet2D } from './build2d'
import { UNET_BLUEPRINTS, narrateUnetStage } from './choreography'

export {
  detectUnet,
  inferUnetComponentKind,
  type UnetBlueprintKind,
  type UnetDetectedSpec,
} from './detect'
export { buildUnet2D } from './build2d'
export { UNET_BLUEPRINTS, narrateUnetStage } from './choreography'

export const unetBlock: BlockPlugin<UnetDetectedSpec> = {
  id: 'block.unet',
  role: 'domain',
  displayName: 'Multi-Scale Spatial U-Net & Convolutional Pyramid',
  ports: {
    in: ['spatial_features_or_latent'],
    out: ['decoded_spatial_features'],
  },
  noveltyScore: 2,
  motionPrimitives: ['skip_bridge', 'patchify'],
  detect: detectUnet,
  build2D: buildUnet2D,
  narrateStage: narrateUnetStage,
  composableBlueprints: UNET_BLUEPRINTS,
}
