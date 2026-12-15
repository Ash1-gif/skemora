/**
 * Compatibility Facade for Semantic 2D Layout (`src/engine/semantic/layout.ts`).
 *
 * All layout math now lives in `src/modular/solvers/` (Spine, Cycle, DualColumn, MultiBranch, Hourglass).
 */
import type { ArchSpec } from '../spec'
import { isNodeExpanded as modularIsNodeExpanded, solveDiagramLayout } from '../../modular/solvers'
import type { DiagramLayout, SemanticNode, WorkspaceState } from './types'

export const isNodeExpanded = modularIsNodeExpanded

export function computeDiagramLayout(
  root: SemanticNode,
  spec: ArchSpec,
  state: WorkspaceState
): DiagramLayout {
  return solveDiagramLayout({ root, spec, state })
}
