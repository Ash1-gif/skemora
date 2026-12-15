/**
 * Level-1 Archetype: Latent UNet Diffusion (`diffusion_unet`).
 * Handles SDXL, SD 1.5/2.1, Stable Video Diffusion, AudioLDM UNet
 * preserving U-shaped skip rails, `innerBlocks`, and `hourglass_unet` 3D Atlas.
 */
import type { ArchetypeEngine } from '../types'
import {
  buildNativeAtlas,
  buildPrimitiveEnrichedSteps,
  buildPrimitiveEnrichedTimeline,
  buildPrimitiveEnrichedTree,
  computeArchetypeSolverLayout,
  narratePrimitiveEnrichedStage,
} from '../llm/shared'

export const DIFFUSION_UNET_ARCHETYPE: ArchetypeEngine = {
  id: 'diffusion_unet',
  displayName: 'Latent U-Net Diffusion (Down-ResNet -> Bottleneck -> Skip Up-Decoder -> VAE)',
  solverId: 'hourglass',
  matches(detection) {
    return detection.archetypeId === 'diffusion_unet'
  },
  buildSemanticTree: buildPrimitiveEnrichedTree,
  computeLayout: (tree, ctx, state) => computeArchetypeSolverLayout('hourglass', tree, ctx, state),
  buildAtlas: buildNativeAtlas,
  buildFlowTimeline: buildPrimitiveEnrichedTimeline,
  getWalkthroughSteps: buildPrimitiveEnrichedSteps,
  narrateStage: narratePrimitiveEnrichedStage,
}
