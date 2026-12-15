/**
 * Solver 5: Skip-Connected Hourglass Encoder-Bottleneck-Decoder (`hourglass`).
 *
 * Handles Latent UNet Diffusion (`diffusion_unet`: SDXL, SD 1.5/2.1, SVD, AudioLDM)
 * and symmetric U-shaped encoder-decoder architectures with explicit right-side skip rails.
 */
import type { DiagramLayout } from '../../engine/semantic/types'
import { computeStructuralDiagramLayout } from '../../engine/structural/structuralSemantic'
import { findNodeById, solveComposableDagLayout, solveFocusLayout } from './geometry'
import { solveSpineLayout } from './spineSolver'
import type { LayoutSolver, LayoutSolverInput } from './types'

export function solveHourglassLayout(input: LayoutSolverInput): DiagramLayout {
  const { root, spec, state } = input
  if (spec.subfamilyGraph) {
    return solveComposableDagLayout(input, { variant: 'hourglass' })
  }
  if (state.focusedNodeId) {
    const hit = findNodeById(root, state.focusedNodeId)
    if (hit) return solveFocusLayout(hit, spec, state)
  }
  if (spec.modality === 'structural' && spec.structural) {
    return computeStructuralDiagramLayout(root, spec, state)
  }
  return solveSpineLayout(input)
}

export const HOURGLASS_SOLVER: LayoutSolver = {
  id: 'hourglass',
  displayName: 'Hourglass UNet Skip-Rail Solver',
  supportedModalities: ['diffusion_unet', 'hourglass'],
  solve: solveHourglassLayout,
}
