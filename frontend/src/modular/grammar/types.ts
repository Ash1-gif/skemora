/**
 * Declarative Architecture Grammar Contracts (`src/modular/grammar/types.ts`).
 *
 * Pure compositional DSL: zero React, Three.js, DOM, visualization/, or API imports,
 * and zero `any` casts. Composes Layout Solvers, vertical `BlockPlugin`s, and arbitrary
 * side branches (`MTP Head`, `N-Gram Memory`, etc.) across 2D and 3D.
 */
import type { DomainFamilyId } from '../../engine/domains/types'
import type { SolverId } from '../solvers/types'

export interface DeclarativeBranchSpec {
  id: string
  attachTo: 'stem' | 'backbone' | 'head' | string
  placement: 'side_branch' | 'before' | 'after'
  blockId: string
  label: string
  badge?: string
  sublabel?: string
  narration?: string
}

export interface DeclarativeStageNarrationPatch {
  chapter?: string
  headline?: string
  body?: string[]
  analogy?: string
}

export interface DeclarativeArchitectureSpec {
  id: string
  displayName: string
  familyId: DomainFamilyId
  solverId: SolverId
  match: {
    modelTypes?: string[]
    requiredTensors?: string[]
    optionalTensors?: string[]
    forbiddenTensors?: string[]
  }
  stem?: string
  backbone: {
    blocks: string[]
    cyclePattern?: 'uniform' | 'staged' | 'periodic'
  }
  head?: string[]
  branches?: DeclarativeBranchSpec[]
  storyOverrides?: {
    intro?: string
    highlightBlockIds?: string[]
    stageNarrations?: Record<string, DeclarativeStageNarrationPatch>
  }
}
