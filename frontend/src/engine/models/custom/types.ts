/**
 * Tier-3 Pluggable Per-Model Blueprint contract.
 * Each of the 1,203 verified Hugging Face models registers a dedicated CustomModelBlueprint
 * composing:
 *   Layer 1 (Domain Family grammar) -> Layer 2 (Subfamily topology) -> Layer 3 (Model-specific 2D/3D/Live overrides).
 */
import type { Atlas3DArchetype, ConcreteTopologyNode, Custom2DInnerBlock, DomainFamilyId } from '../../domains/types'

export type { Atlas3DArchetype, Custom2DInnerBlock }

export interface Custom2DStageSpec {
  id: string
  label: string
  badge: string
  opKind: ConcreteTopologyNode['opKind']
  repeatCount?: number
  shapeExpr: string
  formula: string
  summary: string
  innerBlocks?: Custom2DInnerBlock[]
  leftPill?: { label: string; sublabel?: string }
  callout?: string
  column?: ConcreteTopologyNode['column']
  previewKind?: ConcreteTopologyNode['previewKind']
}

export interface Custom3DStageSpec {
  stageId: string
  archetype: Atlas3DArchetype
  matrixCount?: number
  headCount?: number
  spatialScale?: [number, number, number]
  accentHex?: string
  skipToStageId?: string
  bridgeLabel?: string
}

export interface CustomLiveStepSpec {
  stageId: string
  headline: string
  summary: string
  formula: string
  intuition?: string
}

export interface CustomModelBlueprintInput {
  repoId: string
  archKey: string
  family: DomainFamilyId
  subfamilyId: string
  priority?: 'P0' | 'P1' | 'P2' | 'P3' | 'P4' | 'P5'
  displayName: string
  paperOrFamily: string
  summary: string
  mechanisms: string[]
  /** Layer-0 atomic trait IDs activated by this model (e.g., ['attn.gqa', 'norm.qk_norm', 'ffn.swiglu']). */
  traits?: string[]
  defaultDims?: {
    hidden?: number
    layers?: number
    heads?: number
    kvHeads?: number
    intermediate?: number
    vocab?: number
    resolution?: string
    vaeCompression?: string
    experts?: number
    activeExperts?: number
    contextLength?: number
  }
  diagram2d?: {
    inputLabel?: string
    outputLabel?: string
    leftCallouts?: Array<{ title: string; detail: string }>
    rightCallouts?: Array<{ title: string; detail: string }>
    stages?: Custom2DStageSpec[]
    stageOverrides?: Record<string, Partial<Custom2DStageSpec>>
  }
  atlas3d?: {
    focusLabel?: string
    layoutStyle?: 'vertical_spine' | 'hourglass_unet' | 'dual_branch_vlm' | 'flow_trajectory' | 'codec_cascade'
    stages?: Custom3DStageSpec[]
  }
  liveExplanation?: {
    tourTitle?: string
    focusSummary: string
    stageNarrations?: Record<string, Partial<CustomLiveStepSpec>>
  }
}

export interface CustomModelBlueprint extends CustomModelBlueprintInput {
  isCustomModelFile: true
  slug: string
}
