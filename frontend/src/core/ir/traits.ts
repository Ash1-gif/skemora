/**
 * Core IR: Layer 0 Atomic Trait Contracts (`src/core/ir/traits.ts`).
 * Self-claiming SafeTensors tensor signatures + tensor-derived math + 3-preset subgraphs.
 */
import type { GraphEdge, GraphNode, ValidationResult } from './graph'
import { isNonEmptyString } from './graph'
import type { SafeTensorsManifest } from './manifest'
import type { ExplanationBeat } from './storyboard'
import { isImportanceWeight } from './storyboard'
import type { TensorRecord, TensorTopology } from './topology'

export type TraitCategory =
  | 'attention'
  | 'ssm_hybrid'
  | 'ffn'
  | 'norm'
  | 'position'
  | 'heads'
  | 'multimodal'
  | 'vision_video'
  | 'audio_signal'
  | 'graph_spatial'
  | 'structured_science'

export interface TensorPatternSpec {
  requiredPatterns: string[]
  optionalPatterns?: string[]
  forbiddenPatterns?: string[]
}

export interface TraitContext {
  slotId: string
  prefix: string
  matchedTensors: Record<string, TensorRecord>
  allLayerTensors: TensorRecord[]
  manifest: SafeTensorsManifest
  topology: TensorTopology
  variantId?: number
  layerIndices?: number[]
  slotOptions?: Record<string, unknown>
}

export interface SubgraphFragment {
  nodes: GraphNode[]
  edges: GraphEdge[]
  entryNodeId?: string
  exitNodeId?: string
  claimedKeys?: string[]
}

export type TraitInsights = Record<string, string | number | boolean | null>

export interface AtomicTrait {
  id: string
  category: TraitCategory
  displayName: string
  importanceWeight: 1 | 2 | 3
  tensorPatterns: TensorPatternSpec
  claimTensors(tensors: TensorRecord[]): Record<string, TensorRecord>
  buildSubgraph(ctx: TraitContext): SubgraphFragment
  extractMetrics(ctx: TraitContext): TraitInsights
  computeInsights?(ctx: TraitContext): TraitInsights
  buildExplanationBeats(ctx: TraitContext): ExplanationBeat[]
}

const VALID_CATEGORIES: ReadonlySet<TraitCategory> = new Set([
  'attention',
  'ssm_hybrid',
  'ffn',
  'norm',
  'position',
  'heads',
  'multimodal',
  'vision_video',
  'audio_signal',
  'graph_spatial',
  'structured_science',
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
  if (!t.tensorPatterns || typeof t.tensorPatterns !== 'object') errors.push('trait.tensorPatterns must be an object')
  if (typeof t.claimTensors !== 'function') errors.push('trait.claimTensors must be a function')
  if (typeof t.buildSubgraph !== 'function') errors.push('trait.buildSubgraph must be a function')
  if (typeof t.extractMetrics !== 'function') errors.push('trait.extractMetrics must be a function')
  if (typeof t.buildExplanationBeats !== 'function') errors.push('trait.buildExplanationBeats must be a function')
  return errors.length === 0 ? { ok: true, value: raw as AtomicTrait, errors: [] } : { ok: false, errors }
}
