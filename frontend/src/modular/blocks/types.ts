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
  | 'io'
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
  attentionMatrix?: { mask?: string }
  richMeta?: RichFlowStepMeta
}

export interface BlockDetectContext {
  spec: ArchSpec
  layerIdx?: number
  role?: 'decoder' | 'encoder' | 'vision' | 'projector' | 'text'
  isEncoder?: boolean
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
  intermediateSize?: number
  vocabSize?: number | null
  numHeads?: number
  numKvHeads?: number
  headDim?: number
  activationLabel?: string
  normLabelBase?: string
  isCausal: boolean
  isEncoder?: boolean
  isSeq2SeqEnc?: boolean
  isSeq2SeqDec?: boolean
  isStandalone?: boolean
  modeHint?: string
  helpers: BlockTensorHelpers
}

export interface BlockFlowContext {
  spec: ArchSpec
  layerIdx: number
  visionLayerIdx?: number
  visionGrid?: VisionPatchGrid
  isStandalone?: boolean
  isCrossAttnFusion?: boolean
  mergedTokens?: number
  preset: DetailPreset
  stagePrefix: string
  activeMask: AttentionMaskKind
  hasRope: boolean
  isEncoder: boolean
  isSeq2SeqEnc?: boolean
  isVlmPrefixBidir?: boolean
  prefixLen?: number
  kvBytes: number | null
  seqLen?: number
  tokens?: string[]
  flowTokens?: Array<{ text: string; tokenId: number }>
  prompt?: string
  qHeads?: number
  kvHeads?: number
  headDim?: number
  intermediateSize?: number
  attentionMatrix?: FlowAttentionMatrix
  moeRouting?: FlowMoeRouting
  resolveIds: (candidates: string[], fallback?: string[]) => string[]
  hasResolvedId?: (id: string) => boolean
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
  visionLayerIdx?: number
  isEncoder: boolean
  activeMask: MaskMode
  visionMaskMode?: MaskMode
  hasRope: boolean
  attnFlops: number | null
  kvBytes: number | null
  attnNodeId?: string
  ffnNodeId?: string
  visionPatchNodeId?: string
  visionAttnNodeId?: string
  visionFfnNodeId?: string
  projectorNodeId?: string
  attnTensors: WalkthroughTensorEvidence[]
  ffnTensors: WalkthroughTensorEvidence[]
  visionPatchTensors?: WalkthroughTensorEvidence[]
  visionAttnTensors?: WalkthroughTensorEvidence[]
  visionFfnTensors?: WalkthroughTensorEvidence[]
  projectorTensors?: WalkthroughTensorEvidence[]
  previewMatrix?: WalkthroughStep['previewMatrix']
  visionPatchPreviewMatrix?: WalkthroughStep['previewMatrix']
  visionAttnPreviewMatrix?: WalkthroughStep['previewMatrix']
  visionFfnPreviewMatrix?: WalkthroughStep['previewMatrix']
  projectorPreviewMatrix?: WalkthroughStep['previewMatrix']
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
