/**
 * Shared Live Explanation Flow, Tokenization, Vision Patch, Walkthrough, and Stage Narration
 * Contracts & Pure Utilities (`src/core/explainer/flowTypes.ts`).
 * Decoupled from visualization / Three.js and legacy engine files.
 */
import type { DetailPreset } from '../ir'

export type FlowTokenRole = 'text' | 'vision_patch' | 'cls' | 'register' | 'special'

export interface FlowToken {
  index: number
  text: string
  tokenId: number
  role: FlowTokenRole
}

export type ImagePreset = 'native' | '224' | '384' | 'dynamic'

export interface VisionPatchGrid {
  rows: number
  cols: number
  patchSize: number
  numPatches: number
  hasCls: boolean
  numRegisters: number
  spatialMergeSize: number
  mergedTokens: number
  totalVisionTokens: number
  imageHeight: number
  imageWidth: number
  channels: number
  temporalPatchSize: number | null
}

export type FlowStageRole =
  | 'input'
  | 'tokenizer'
  | 'weights'
  | 'activation'
  | 'aggregate'
  | 'vision'
  | 'adapter'
  | 'output'

export type FlowAnimationKind =
  | 'tokens'
  | 'embed'
  | 'patchify'
  | 'norm'
  | 'qkv'
  | 'rope'
  | 'softmax'
  | 'swiglu'
  | 'moe'
  | 'merger'
  | 'residual'
  | 'logits'

export type AttentionMaskKind =
  | 'causal'
  | 'sliding_window'
  | 'bidirectional'
  | 'windowed'
  | 'prefix_bidirectional'
  | 'cross_attention'

export interface FlowAttentionMatrix {
  size: number
  mask: AttentionMaskKind
  weights: number[][]
  rowLabels?: string[]
  colLabels?: string[]
}

export interface FlowMoeRouting {
  numExperts: number
  expertsPerTok: number
  activeExperts: number[]
  gateWeights: number[]
  sharedExperts?: number
  sharedIntermediateSize?: number
}

export interface FlowPrediction {
  label: string
  prob: number
}

export type StepVisualKind =
  | 'tokens'
  | 'embed'
  | 'patchify'
  | 'norm'
  | 'qkv'
  | 'rope'
  | 'softmax'
  | 'swiglu'
  | 'moe'
  | 'merger'
  | 'residual'
  | 'logits'
  | 'vae_reparam'
  | 'vae_spatial'
  | 'unet_skip'
  | 'denoising_loop'
  | 'adaln_mod'
  | 'conv_scan'
  | 'ssm_scan'
  | 'waveform_spec'
  | 'rvq_codebook'
  | 'graph_mp'
  | 'tree_ensemble'
  | 'world_rollout'
  | 'spatial_3d'
  | 'layer_stack'

export interface FlowRichStepMeta {
  chapter: string
  headline: string
  body: string[]
  legend: Array<{ role: 'io' | 'weight' | 'act' | 'agg' | 'vision' | 'adapter'; text: string }>
  analogy?: string
  visualKind?: StepVisualKind
  componentKind?: string
  layerWords?: [string, string]
  repeatCount?: number
  tensorPatterns?: string[]
  flopsEstimate?: number | null
}

export interface FlowStage {
  id: string
  title: string
  subtitle: string
  formula: string
  role: FlowStageRole
  animationKind: FlowAnimationKind
  targetNodeIds: string[]
  edgeFlowFromIds: string[]
  edgeFlowToIds: string[]
  tensorShape: string
  attentionMatrix?: FlowAttentionMatrix
  moeRouting?: FlowMoeRouting
  topPredictions?: FlowPrediction[]
  minPreset: DetailPreset
  dwell?: number
  layerRange?: [number, number]
  richMeta?: FlowRichStepMeta
}

export interface FlowTimelineOptions {
  prompt: string
  preset?: DetailPreset
  selectedLayer: number
  selectedVisionLayer: number
  imagePreset?: ImagePreset
}

export type ExplainerMaskMode = 'causal' | 'bidirectional' | 'sliding_window' | 'cross_attention'
export type ExplainerTensorRole =
  | 'act'
  | 'weight'
  | 'norm'
  | 'kv'
  | 'moe'
  | 'vision'
  | 'proj'
  | 'dim'
  | 'head'
  | 'token'
  | 'router'
  | 'ssm'

export interface WalkthroughTokenPill {
  label: string
  role: ExplainerTensorRole
}

export interface WalkthroughTensorEvidence {
  name: string
  shape: number[] | null
  dtype: string | null
  numel: number | null
  verified: boolean
}

export interface WalkthroughStep {
  id: string
  phase: string
  title: string
  nodeId?: string
  component: 'vision' | 'projector' | 'text' | 'head' | 'io'
  summary: string
  formula: string
  inputShape: string
  outputShape: string
  pills: WalkthroughTokenPill[]
  tensors: WalkthroughTensorEvidence[]
  flopsPerToken: number | null
  kvCacheBytesPerToken: number | null
  maskMode?: ExplainerMaskMode
  previewMatrix?: {
    name: string
    values: number[][]
    rowLabels?: string[]
    columnLabels?: string[]
    probability?: boolean
    formula: string
  }
}

export type AtlasRole = 'weight' | 'act' | 'agg' | 'vision' | 'adapter' | 'io'

export interface StageNarration {
  chapter: string
  headline: string
  body: string[]
  legend: Array<{ role: AtlasRole; text: string }>
  analogy?: string
}

export const DEFAULT_FLOW_PROMPT = 'The capital of France is'

const COMMON_SUFFIXES = [
  'ization', 'ational', 'fulness', 'lessness', 'iveness', 'ability', 'ibility',
  'ement', 'ment', 'ness', 'tion', 'sion', 'ance', 'ence', 'able', 'ible',
  'ical', 'ally', 'ing', 'est', 'ed', 'er', 'ly',
]

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0
}

function splitWordSubwords(word: string): string[] {
  if (word.length <= 7) return [word]
  const camelParts = word.replace(/([a-z])([A-Z])/g, '$1\0$2').split('\0')
  if (camelParts.length > 1) return camelParts.flatMap(p => splitWordSubwords(p))
  const lower = word.toLowerCase()
  for (const suffix of COMMON_SUFFIXES) {
    if (lower.endsWith(suffix) && word.length - suffix.length >= 3) {
      return [...splitWordSubwords(word.slice(0, word.length - suffix.length)), word.slice(word.length - suffix.length)]
    }
  }
  if (word.length > 10) {
    const mid = Math.ceil(word.length / 2)
    return [word.slice(0, mid), word.slice(mid)]
  }
  return [word]
}

export function tokenizePrompt(prompt: string, spec: { vocab_size?: number | null }): FlowToken[] {
  const trimmed = prompt.trim()
  if (!trimmed) return []
  const vocabSize = spec.vocab_size && spec.vocab_size > 0 ? spec.vocab_size : 32000
  const rawChunks = trimmed.match(/<image>|[A-Za-z]+(?:'[A-Za-z]+)?|\d+|[^\sA-Za-z\d]/g) ?? []
  const pieces: string[] = []
  for (const chunk of rawChunks) {
    if (chunk === '<image>') {
      pieces.push(chunk)
    } else if (/^[A-Za-z]+$/.test(chunk)) {
      pieces.push(...splitWordSubwords(chunk))
    } else if (/^\d+$/.test(chunk) && chunk.length > 4) {
      for (let i = 0; i < chunk.length; i += 3) pieces.push(chunk.slice(i, i + 3))
    } else {
      pieces.push(chunk)
    }
  }
  return pieces.map((piece, index) => ({
    index,
    text: piece,
    tokenId: vocabSize > 1 ? 1 + (fnv1a32(piece) % (vocabSize - 1)) : 0,
    role: 'text',
  }))
}

export function resolveEffectivePrompt(prompt: string): string {
  return prompt.trim() ? prompt : DEFAULT_FLOW_PROMPT
}

export function tokenizeEffectivePrompt(prompt: string, spec: { vocab_size?: number | null }): FlowToken[] {
  return tokenizePrompt(resolveEffectivePrompt(prompt), spec)
}

export interface VisionPatchSpecSlice {
  vision?: {
    patch_size?: number | null
    image_size?: number | number[] | null
    has_cls_token?: boolean
    num_register_tokens?: number | null
    num_channels?: number | null
    temporal_patch_size?: number | null
  } | null
  projector?: {
    spatial_merge_size?: number | null
    vision_feature_select_strategy?: string | null
  } | null
}

export function buildVisionPatches(spec: VisionPatchSpecSlice, imagePreset?: ImagePreset): VisionPatchGrid {
  const vision = spec.vision
  if (!vision) {
    return {
      rows: 14, cols: 14, patchSize: 16, numPatches: 196, hasCls: false, numRegisters: 0,
      spatialMergeSize: 1, mergedTokens: 196, totalVisionTokens: 196,
      imageHeight: 224, imageWidth: 224, channels: 3, temporalPatchSize: null,
    }
  }
  const patchSize = vision.patch_size && vision.patch_size > 0 ? vision.patch_size : 14
  const spatialMergeSize = Math.max(1, spec.projector?.spatial_merge_size ?? 1)
  let height = 224
  let width = 224
  if (imagePreset === '384') {
    height = 384; width = 384
  } else if (imagePreset !== '224' && imagePreset !== 'dynamic' && typeof vision.image_size === 'number' && vision.image_size > 0) {
    height = vision.image_size; width = vision.image_size
  } else if (imagePreset !== '224' && imagePreset !== 'dynamic' && Array.isArray(vision.image_size) && vision.image_size.length === 2) {
    height = vision.image_size[0]; width = vision.image_size[1]
  } else if (imagePreset === 'dynamic' || !vision.image_size) {
    const unit = patchSize * Math.max(1, spatialMergeSize)
    const snapped = Math.max(unit, Math.round(448 / unit) * unit)
    height = snapped; width = snapped
  }

  const rows = Math.max(1, Math.floor(height / patchSize))
  const cols = Math.max(1, Math.floor(width / patchSize))
  const numPatches = rows * cols
  const hasCls = Boolean(vision.has_cls_token)
  const numRegisters = vision.num_register_tokens ?? 0
  const totalVisionTokens = numPatches + (hasCls ? 1 : 0) + numRegisters
  const mergedTokens =
    spatialMergeSize > 1
      ? Math.max(1, Math.floor(rows / spatialMergeSize)) * Math.max(1, Math.floor(cols / spatialMergeSize))
      : spec.projector?.vision_feature_select_strategy === 'full'
        ? totalVisionTokens
        : numPatches

  return {
    rows, cols, patchSize, numPatches, hasCls, numRegisters, spatialMergeSize, mergedTokens,
    totalVisionTokens, imageHeight: height, imageWidth: width,
    channels: vision.num_channels ?? 3, temporalPatchSize: vision.temporal_patch_size ?? null,
  }
}

export function findFlowStageIndexForNode(timeline: FlowStage[], nodeId: string | null): number {
  if (!nodeId || timeline.length === 0) return -1
  const exactIdx = timeline.findIndex(stage => stage.targetNodeIds.includes(nodeId))
  if (exactIdx >= 0) return exactIdx
  if (nodeId.includes('__mod_')) {
    const parentId = nodeId.split('__mod_')[0]
    const parentIdx = timeline.findIndex(stage => stage.targetNodeIds.includes(parentId))
    if (parentIdx >= 0) return parentIdx
  }
  return -1
}
