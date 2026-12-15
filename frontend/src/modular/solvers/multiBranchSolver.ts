/**
 * Solver 4: Multi-Branch Conditioning DAG (`multi_branch`).
 *
 * Handles DiT/MMDiT Diffusion (`diffusion_dit`), Audio/Speech Cascades (`audio_cascade`),
 * and 18-domain multi-column composable pipelines with left/center/right streams,
 * innerBlocks, side pills, residual rails, and right-hand magnified insets.
 */
import type { DiagramLayout } from '../../engine/semantic/types'
import { computeStructuralDiagramLayout } from '../../engine/structural/structuralSemantic'
import { findNodeById, solveComposableDagLayout, solveFocusLayout } from './geometry'
import { solveSpineLayout } from './spineSolver'
import type { LayoutSolver, LayoutSolverInput } from './types'

export function solveMultiBranchLayout(input: LayoutSolverInput): DiagramLayout {
  const { root, spec, state } = input
  if (spec.subfamilyGraph) {
    return solveComposableDagLayout(input, { variant: 'multi_branch' })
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

export const MULTI_BRANCH_SOLVER: LayoutSolver = {
  id: 'multi_branch',
  displayName: 'Multi-Branch Conditioning & Composable DAG Solver',
  supportedModalities: ['diffusion_dit', 'audio_cascade', 'composable_domain'],
  solve: solveMultiBranchLayout,
}
