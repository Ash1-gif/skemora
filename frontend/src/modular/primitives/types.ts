/**
 * Foundation Component Micro-Engine Contracts (`src/modular/primitives/types.ts`).
 *
 * Each self-contained primitive owns its canonical 3D `atlasFlowIds`, `TourStepVisual` payloads,
 * 2D sub-node semantics, and quantitative narration grounded in dual-source `ModelEvidence`.
 */
import type { FlowStage } from '../../engine/semantic/flowSimulation'
import type { WalkthroughStep } from '../../engine/semantic/walkthroughSteps'
import type { StageNarration } from '../../visualization/diagram/scene3dNarration'
import type { SemanticNode } from '../../engine/semantic/types'
import type { ArchSpec } from '../../engine/spec'
import type { ModelEvidence } from '../evidence/types'

export type PrimitiveCategory =
  | 'attention'
  | 'ssm'
  | 'ffn'
  | 'norm'
  | 'io'
  | 'generative'
  | 'multimodal'
  | 'audio'
  | 'specialized'

export interface PrimitiveFlowContext {
  spec: ArchSpec
  evidence: ModelEvidence
  selectedLayer: number
  selectedVisionLayer: number
}

export interface PrimitiveNarrationContext {
  spec: ArchSpec
  evidence: ModelEvidence
  layer: number
  visionLayer: number
  tokens: string[]
}

export interface PrimitiveNodeContext {
  node: SemanticNode
  spec: ArchSpec
  evidence: ModelEvidence
  layer: number
}

export interface PrimitiveWalkthroughContext {
  step: WalkthroughStep
  spec: ArchSpec
  evidence: ModelEvidence
}

export interface ComponentPrimitive<TSpec = Record<string, any>> {
  id: string
  category: PrimitiveCategory
  displayName: string
  matchesEvidence: (evidence: ModelEvidence, spec?: ArchSpec) => boolean
  extractConfig?: (evidence: ModelEvidence, spec: ArchSpec) => TSpec
  atlasFlowIds: (ctx: { layerIndex?: number; visionLayerIndex?: number; spec: ArchSpec; subId?: string }) => string[]
  enrichSemanticNode?: (ctx: PrimitiveNodeContext) => SemanticNode
  enrichFlowStage?: (stage: FlowStage, ctx: PrimitiveFlowContext) => FlowStage
  enrichWalkthroughStep?: (ctx: PrimitiveWalkthroughContext) => WalkthroughStep
  narrate?: (stage: FlowStage, base: StageNarration, ctx: PrimitiveNarrationContext) => StageNarration
}
