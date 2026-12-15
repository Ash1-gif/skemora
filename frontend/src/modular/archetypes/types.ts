/**
 * Level-1 Archetype Engine Contracts (`src/modular/archetypes/types.ts`).
 *
 * Archetypes compose Layer-0 `ComponentPrimitive`s with high-craft layout/3D/story
 * pipelines without flattening Vision, VLM, Encoder-Decoder, Diffusion, or Audio.
 */
import type { FlowStage, FlowTimelineOptions, VisionPatchGrid } from '../../engine/semantic/flowSimulation'
import type { DetailPreset, DiagramLayout, SemanticNode, WorkspaceState } from '../../engine/semantic/types'
import type { WalkthroughStep } from '../../engine/semantic/walkthroughSteps'
import type { ArchSpec } from '../../engine/spec'
import type { AtlasLayout, AtlasOptions } from '../../visualization/diagram/atlas/core'
import type { StageNarration } from '../../visualization/diagram/scene3dNarration'
import type { DetectionResult, ModelEvidence } from '../evidence/types'
import type { ComponentPrimitive } from '../primitives/types'
import type { SolverId } from '../solvers/types'

export interface ArchetypeContext {
  evidence: ModelEvidence
  detection: DetectionResult
  rawSpec: ArchSpec
  fusedSpec: ArchSpec
  primitives: ComponentPrimitive<any>[]
}

export interface ArchetypeEngine {
  readonly id: string
  readonly displayName: string
  readonly solverId: SolverId
  matches: (detection: DetectionResult, evidence: ModelEvidence) => boolean
  refineSpec?: (ctx: ArchetypeContext) => ArchSpec
  buildSemanticTree: (ctx: ArchetypeContext, selectedLayer: number, selectedVisionLayer?: number) => SemanticNode
  computeLayout: (tree: SemanticNode, ctx: ArchetypeContext, state: WorkspaceState) => DiagramLayout
  buildAtlas: (ctx: ArchetypeContext, opts: AtlasOptions) => AtlasLayout
  buildFlowTimeline: (
    ctx: ArchetypeContext,
    tree: SemanticNode,
    layout: DiagramLayout,
    opts: FlowTimelineOptions
  ) => FlowStage[]
  getWalkthroughSteps: (
    ctx: ArchetypeContext,
    tree: SemanticNode,
    layout: DiagramLayout,
    preset: DetailPreset,
    selectedLayer: number,
    selectedVisionLayer: number
  ) => WalkthroughStep[]
  narrateStage: (
    ctx: ArchetypeContext,
    stage: FlowStage,
    narrCtx: { tokens: string[]; grid: VisionPatchGrid | null; layer: number; visionLayer: number; seqLen?: number }
  ) => StageNarration
}
