/**
 * Phase 1 Core IR: Layer 0 Atomic Trait Contracts (`src/core/ir/traits.ts`).
 * Pure interfaces for reusable architectural mechanisms (no React/SVG/Three.js coupling).
 */
import type {
  GraphEdge,
  GraphNode,
  NormalizedConfig,
  ValidationResult,
} from './graph'
import { isNonEmptyString } from './graph'
import type { ExplanationBeat } from './storyboard'
import { isImportanceWeight } from './storyboard'

export type TraitCategory =
  | 'attention'
  | 'mixer'
  | 'ffn'
  | 'norm'
  | 'position'
  | 'routing'
  | 'head'
  | 'embedding'
  | 'vision'
  | 'conditioning'
  | 'vae'
  | 'ssm'

export interface TraitContext {
  slotId: string
  prefix: string
  config: NormalizedConfig
  verifiedShapes?: Record<string, number[]>
  slotOptions?: Record<string, unknown>
}

export interface SubgraphFragment {
  nodes: GraphNode[]
  edges: GraphEdge[]
  entryNodeId?: string
  exitNodeId?: string
}

export type TraitInsights = Record<string, string | number>

export interface AtomicTrait {
  id: string
  category: TraitCategory
  displayName: string
  importanceWeight: 1 | 2 | 3
  buildSubgraph(ctx: TraitContext): SubgraphFragment
  computeInsights(ctx: TraitContext): TraitInsights
  buildExplanationBeats(ctx: TraitContext): ExplanationBeat[]
}

const VALID_CATEGORIES: ReadonlySet<TraitCategory> = new Set([
  'attention',
  'mixer',
  'ffn',
  'norm',
  'position',
  'routing',
  'head',
  'embedding',
  'vision',
  'conditioning',
  'vae',
  'ssm',
])

export function validateAtomicTrait(raw: unknown): ValidationResult<AtomicTrait> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['AtomicTrait must be an object'] }
  }
  const t = raw as Record<string, unknown>
  if (!isNonEmptyString(t.id)) errors.push('trait.id must be a non-empty string')
  if (!VALID_CATEGORIES.has(t.category as TraitCategory)) errors.push(`trait.category '${String(t.category)}' is invalid`)
  if (!isNonEmptyString(t.displayName)) errors.push('trait.displayName must be a non-empty string')
  if (!isImportanceWeight(t.importanceWeight)) errors.push('trait.importanceWeight must be 1, 2, or 3')
  if (typeof t.buildSubgraph !== 'function') errors.push('trait.buildSubgraph must be a function')
  if (typeof t.computeInsights !== 'function') errors.push('trait.computeInsights must be a function')
  if (typeof t.buildExplanationBeats !== 'function') errors.push('trait.buildExplanationBeats must be a function')
  return errors.length === 0 ? { ok: true, value: raw as AtomicTrait, errors: [] } : { ok: false, errors }
}
