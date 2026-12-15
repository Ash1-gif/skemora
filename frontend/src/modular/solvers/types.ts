/**
 * Modular 2D Layout Solver & Typed Port/Rail Contracts (`src/modular/solvers/types.ts`).
 *
 * Pure geometric layout layer: zero React, Three.js, DOM, visualization/, or API dependencies.
 */
import type { DiagramLayout, LayoutedNode, SemanticNode, WorkspaceState } from '../../engine/semantic/types'
import type { ArchSpec } from '../../engine/spec'
import type { BlockScheduleIR } from '../evidence/types'

export type PortSide = 'top' | 'bottom' | 'left' | 'right'

export interface NamedPort {
  name: string
  side: PortSide
  x: number
  y: number
}

export interface MeasuredBlock {
  node: LayoutedNode
  ports: Record<string, NamedPort>
}

export type RailKind = 'residual' | 'skip' | 'bridge' | 'conditioning' | 'branch'

export interface RailRoute {
  kind: RailKind
  fromId: string
  toId: string
  fromX: number
  fromY: number
  toX: number
  toY: number
  railX?: number
  label?: string
  style?: 'solid' | 'dashed'
}

export type SolverId = 'spine' | 'cycle' | 'dual_column' | 'multi_branch' | 'hourglass'

export interface LayoutSolverInput {
  root: SemanticNode
  spec: ArchSpec
  state: WorkspaceState
  schedule?: BlockScheduleIR
  archetypeId?: string
}

export interface LayoutSolver {
  readonly id: SolverId
  readonly displayName: string
  readonly supportedModalities: readonly string[]
  solve(input: LayoutSolverInput): DiagramLayout
}
