/**
 * Level-1 Archetype: Diffusion Transformer (`diffusion_dit`).
 * Handles FLUX, SD3/SD3.5, HunyuanDiT, PixArt, Wan2.2, CogVideoX, Z-Image-Turbo
 * preserving multi-column `left/center/right`, `innerBlocks`, and `flow_trajectory` 3D Atlas.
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

export const DIFFUSION_DIT_ARCHETYPE: ArchetypeEngine = {
  id: 'diffusion_dit',
  displayName: 'Diffusion / Rectified-Flow Transformer (MMDiT / DiT + VAE + Text Cond)',
  solverId: 'multi_branch',
  matches(detection) {
    return detection.archetypeId === 'diffusion_dit'
  },
  buildSemanticTree: buildPrimitiveEnrichedTree,
  computeLayout: (tree, ctx, state) => computeArchetypeSolverLayout('multi_branch', tree, ctx, state),
  buildAtlas: buildNativeAtlas,
  buildFlowTimeline: buildPrimitiveEnrichedTimeline,
  getWalkthroughSteps: buildPrimitiveEnrichedSteps,
  narrateStage: narratePrimitiveEnrichedStage,
}
