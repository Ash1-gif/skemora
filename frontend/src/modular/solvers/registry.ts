/**
 * Layout Solver Registry & Automatic Dispatcher (`src/modular/solvers/registry.ts`).
 */
import type { DiagramLayout } from '../../engine/semantic/types'
import { computeStructuralDiagramLayout } from '../../engine/structural/structuralSemantic'
import { CYCLE_SOLVER } from './cycleSolver'
import { DUAL_COLUMN_SOLVER } from './dualColumnSolver'
import { findNodeById, mountDeclarativeSideBranches, solveFocusLayout } from './geometry'
import { HOURGLASS_SOLVER } from './hourglassSolver'
import { MULTI_BRANCH_SOLVER } from './multiBranchSolver'
import { SPINE_SOLVER } from './spineSolver'
import type { LayoutSolver, LayoutSolverInput, SolverId } from './types'

export const SOLVER_REGISTRY: Record<SolverId, LayoutSolver> = {
  spine: SPINE_SOLVER,
  cycle: CYCLE_SOLVER,
  dual_column: DUAL_COLUMN_SOLVER,
  multi_branch: MULTI_BRANCH_SOLVER,
  hourglass: HOURGLASS_SOLVER,
}

export function getLayoutSolver(id: SolverId): LayoutSolver {
  return SOLVER_REGISTRY[id]
}

export function resolveSolverIdForInput(input: LayoutSolverInput): SolverId {
  const { spec, schedule, archetypeId } = input
  if (archetypeId === 'diffusion_unet') return 'hourglass'
  if (spec.subfamilyGraph) {
    const hasHourglassNodes = spec.subfamilyGraph.nodes.some(
      n => n.componentKind === 'unet_down' || n.componentKind === 'unet_bottleneck' || n.componentKind === 'unet_up'
    )
    return hasHourglassNodes ? 'hourglass' : 'multi_branch'
  }
  if (spec.modality === 'vlm' && spec.vision && spec.fusion) return 'dual_column'
  if (spec.modality === 'encoder_decoder' && spec.encoder_decoder) return 'dual_column'
  if (
    archetypeId === 'hybrid_ssm' ||
    schedule?.pattern === 'periodic_cycle' ||
    schedule?.pattern === 'staged_warmup' ||
    Boolean(spec.layer_types && spec.layer_types.length > 0)
  ) {
    return 'cycle'
  }
  return 'spine'
}

export function solveDiagramLayout(input: LayoutSolverInput): DiagramLayout {
  const { root, spec, state } = input
  let baseLayout: DiagramLayout

  if (spec.subfamilyGraph) {
    const solverId = resolveSolverIdForInput(input)
    baseLayout = getLayoutSolver(solverId).solve(input)
  } else if (state.focusedNodeId) {
    const focusTarget = findNodeById(root, state.focusedNodeId)
    if (focusTarget) return solveFocusLayout(focusTarget, spec, state)
    const solverId = resolveSolverIdForInput(input)
    baseLayout = getLayoutSolver(solverId).solve(input)
  } else if (spec.modality === 'structural' && spec.structural) {
    baseLayout = computeStructuralDiagramLayout(root, spec, state)
  } else {
    const solverId = resolveSolverIdForInput(input)
    baseLayout = getLayoutSolver(solverId).solve(input)
  }

  return mountDeclarativeSideBranches(baseLayout, spec, state)
}
