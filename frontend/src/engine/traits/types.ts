/**
 * Layer 0: Atomic Architectural Traits Contract.
 * Reusable cross-family mechanisms providing quantitative dimension math and
 * metric-aware contrastive insights for Live Explanations and Inspector badges.
 */
import type { ArchSpec } from '../spec'

export type TraitCategory =
  | 'attention'
  | 'ffn'
  | 'norm'
  | 'position'
  | 'vae'
  | 'ssm'
  | 'head'
  | 'conditioning'

export interface TraitInsight {
  traitId: string
  category: TraitCategory
  title: string
  metricBadge: string
  contrastSummary: string
  formula: string
  metrics: Record<string, string | number>
}

export interface AtomicTrait {
  id: string
  category: TraitCategory
  title: string
  contrastBaseline: string
  computeInsights: (spec: ArchSpec) => TraitInsight
}
