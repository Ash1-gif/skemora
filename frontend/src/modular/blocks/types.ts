/**
 * Canonical Vertical BlockPlugin Contracts (`src/modular/blocks/types.ts`).
 *
 * Strictly renderer-agnostic: ZERO imports from Three, React, visualization,
 * solvers, or api.ts, and ZERO unsafe dynamic casts.
 */
import type { ArchSpec, ParamSource } from '../../engine/spec'
import type { ModelComponent, TensorInfo, TensorRef } from '../../graph/types'
import type {
  AttentionMaskKind,
  FlowAttentionMatrix,
  FlowMoeRouting,
  FlowStage,
  VisionPatchGrid,
} from '../../engine/semantic/flowSimulation'
import type { DetailPreset, SemanticNode } from '../../engine/semantic/types'
import type { MaskMode } from '../../engine/semantic/tensorScene'
import type { WalkthroughStep, WalkthroughTensorEvidence } from '../../engine/semantic/walkthroughSteps'
import type { RichFlowStepMeta } from '../../engine/domains/types'
import type { MotionPrimitive } from '../choreography/types'
import type { SubStepBlueprint } from '../primitives/blueprintTypes'

export type BlockPluginRole =
  | 'attention'
  | 'ffn'
  | 'codec'
  | 'mixer'
  | 'norm'
  | 'vision'
  | 'projector'
  | 'audio'
  | 'head'
  | 'domain'

export type BlockAtlasRole = 'io' | 'weight' | 'act' | 'agg' | 'vision' | 'adapter'

export interface BlockStageNarration {
  chapter: string
  headline: string
  body: string[]
  legend: Array<{ role: BlockAtlasRole; text: string }>
  analogy?: string
}

export interface BlockFlowStageInput {
  id: string
  title: string
  subtitle: string
  layerRange?: [number, number]
  role?: string
  moeRouting?: FlowMoeRouting
  richMeta?: RichFlowStepMeta
}

export interface BlockDetectContext {
  spec: ArchSpec
  layerIdx?: number
  role?: 'decoder' | 'encoder' | 'vision'
}

export interface BlockTensorHelpers {
  tref: (t: TensorInfo) => TensorRef
  findAny: (moduleOrCat: string, componentOverride?: ModelComponent) => TensorInfo[]
  moeByLayer?: () => TensorInfo[]
  resolveParamInfo: (
    ts: TensorInfo[],
    estimated: number | null,
  ) => {
    params: number | null
    verified_params: number | null
    estimated_params: number | null
    param_source: ParamSource
  }
  getShapeStr: (shape: number[] | null) => string | null
  linearShapeStr: (
    ts: TensorInfo[],
    inDim: number | null,
    outDim: number | null,
    transposedConv1D?: boolean,
  ) => string | null
}

export interface Block2DContext {
  spec: ArchSpec
  layerIdx: number
  component: ModelComponent
  /** Node id prefix, e.g. `layer_3` or `enc_layer_0`. */
  idPrefix: string
  hiddenSize: number
  numHeads?: number
  numKvHeads?: number
  headDim?: number
  isCausal: boolean
  modeHint?: string
  helpers: BlockTensorHelpers
}

export interface BlockFlowContext {
  spec: ArchSpec
  layerIdx: number
  preset: DetailPreset
  stagePrefix: string
  activeMask: AttentionMaskKind
  hasRope: boolean
  isEncoder: boolean
  kvBytes: number | null
  seqLen?: number
  tokens?: string[]
  attentionMatrix?: FlowAttentionMatrix
  moeRouting?: FlowMoeRouting
  resolveIds: (candidates: string[], fallback?: string[]) => string[]
  norm1Ids: string[]
  res1Ids: string[]
  incomingIds: string[]
  postAttnNormIds: string[]
  norm2Ids: string[]
  res2Ids: string[]
  postFfnNormIds: string[]
  attnNodeId: string
  ffnNodeId: string
}

export interface BlockWalkthroughContext {
  spec: ArchSpec
  layerIdx: number
  isEncoder: boolean
  activeMask: MaskMode
  hasRope: boolean
  attnFlops: number | null
  kvBytes: number | null
  attnNodeId?: string
  ffnNodeId?: string
  attnTensors: WalkthroughTensorEvidence[]
  ffnTensors: WalkthroughTensorEvidence[]
  previewMatrix?: WalkthroughStep['previewMatrix']
  moeRouting?: FlowMoeRouting
}

export interface BlockNarrationContext {
  spec: ArchSpec
  tokens: string[]
  grid: VisionPatchGrid | null
  layer: number
  visionLayer: number
  seqLen?: number
}

export interface BlockPlugin<TSpec = unknown> {
  id: string
  role: BlockPluginRole
  displayName: string
  ports: {
    in: string[]
    out: string[]
  }
  noveltyScore: 1 | 2 | 3
  motionPrimitives: MotionPrimitive[]
  detect: (ctx: BlockDetectContext) => TSpec | null
  build2D?: (detected: TSpec, ctx: Block2DContext) => SemanticNode
  buildFlowStages?: (detected: TSpec, ctx: BlockFlowContext) => FlowStage[]
  buildWalkthroughSteps?: (detected: TSpec, ctx: BlockWalkthroughContext) => WalkthroughStep[]
  narrateStage?: (
    detected: TSpec,
    stage: BlockFlowStageInput,
    ctx: BlockNarrationContext,
  ) => BlockStageNarration | null
  composableBlueprints?: Record<string, SubStepBlueprint[]>
}
