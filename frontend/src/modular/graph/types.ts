/**
 * Unified BlockGraph IR Contracts (`src/modular/graph/types.ts`).
 *
 * Replaces duplicate `ArchitectureIR` (`engine/ir/architectureIR.ts`) with ONE canonical graph IR
 * representing both native Transformer/VLM/Vision/Enc-Dec towers and multi-column composable
 * Diffusion/Audio/Domain topologies. Pure domain types: zero React, Three.js, visualization/, or API imports.
 */
import type { DomainClassification, PerLayerSchedule, SubfamilyEngineIR } from '../../engine/domains/types'
import type { ArchSpec, ModelModality, VisionSpec } from '../../engine/spec'
import type { TensorInfo } from '../../graph/types'
import type { BlockScheduleIR } from '../evidence/types'
import type { SolverId } from '../solvers/types'
import type { DeclarativeBranchSpec } from '../grammar/types'

export type BlockTowerRole =
  | 'vision'
  | 'projector'
  | 'encoder'
  | 'decoder'
  | 'conditioning'
  | 'backbone'
  | 'codec'
  | 'auxiliary'

export type BlockNodeRole =
  | 'input'
  | 'embed'
  | 'norm'
  | 'attention'
  | 'mla'
  | 'ssm'
  | 'mlp'
  | 'moe'
  | 'dit'
  | 'unet_down'
  | 'unet_mid'
  | 'unet_up'
  | 'vae'
  | 'projector'
  | 'audio_codec'
  | 'head'
  | 'residual'
  | 'output'
  | 'domain_stage'

export type BlockEdgeKind =
  | 'data'
  | 'residual'
  | 'skip'
  | 'conditioning'
  | 'cross_attn'
  | 'branch'

export type BlockMaskKind =
  | 'causal'
  | 'sliding_window'
  | 'bidirectional'
  | 'windowed'
  | 'prefix_bidirectional'
  | 'cross_attention'

export interface BlockPortSpec {
  in: string[]
  out: string[]
}

export interface BlockTowerCrossAttention {
  sourceTower: 'encoder' | 'vision'
  numHeads: number
  numKvHeads: number
  headDim: number
  everyLayer: boolean
  layerIndexes?: number[]
}

export interface BlockTowerConfig {
  selectedLayer: number
  hiddenSize: number
  intermediateSize: number
  normType: string
  normMode: ArchSpec['norm_mode']
  positional: ArchSpec['positional'] | VisionSpec['positional'] | 'mrope'
  usesRopeAtSelectedLayer: boolean
  attention: {
    kind: ArchSpec['attention']['kind'] | 'bidirectional' | 'windowed'
    numHeads: number
    numKvHeads: number
    headDim: number
    isCausal: boolean
    maskMode: BlockMaskKind
    slidingWindow: number | null
    qkNorm: boolean
    qkNormPerHead: boolean
    bias: boolean
    oProjBias: boolean
    qkvFused: boolean
    mla: ArchSpec['attention']['mla']
  }
  crossAttention: BlockTowerCrossAttention | null
  ffn: {
    gated: boolean
    activation: string
    isMoe: boolean
    bias: boolean
  }
  head: {
    kind:
      | 'lm_head'
      | 'masked_lm'
      | 'classifier'
      | 'pooler'
      | 'forecast_head'
      | 'vision_head'
      | 'encoder_output'
      | 'none'
    label: string
    vocabSize: number | null
    tiedEmbeddings: boolean
    numLabels: number | null
  }
}

export interface BlockGraphNode {
  id: string
  towerId: string
  parentId?: string
  role: BlockNodeRole
  label: string
  sublabel?: string
  column?: 'left' | 'center' | 'right'
  primitiveId?: string
  componentKind?: string
  repeatCount?: number
  layerRange?: [number, number]
  variantIndex?: number
  ports: BlockPortSpec
  atlasFlowIds: string[]
  claimedTensors: TensorInfo[]
  metadata?: Record<string, string | number | boolean | null>
}

export interface BlockGraphEdge {
  id: string
  source: string
  target: string
  sourcePort?: string
  targetPort?: string
  kind: BlockEdgeKind
  label?: string
}

export interface BlockGraphTower {
  id: string
  role: BlockTowerRole
  label: string
  solverId: SolverId
  layerCount: number
  nodeIds: string[]
  config?: BlockTowerConfig
  metadata?: Record<string, string | number | boolean | null>
}

export interface BlockGraphIR {
  modelId: string
  archetypeId: string
  solverId: SolverId
  modality: ModelModality
  hasVision: boolean
  hasProjector: boolean
  hasEncoder: boolean
  hasDecoder: boolean
  isEncoderDecoder: boolean
  isStructural: boolean
  towers: BlockGraphTower[]
  nodes: BlockGraphNode[]
  edges: BlockGraphEdge[]
  schedule: BlockScheduleIR
  tensorBindingsByNodeId: Record<string, TensorInfo[]>
  unmappedTensors: string[]
  tensorCoveragePct: number
  domainClassification?: DomainClassification | null
  subfamilyGraph?: SubfamilyEngineIR | null
  perLayerSchedule?: PerLayerSchedule | null
  sideBranches?: DeclarativeBranchSpec[]
}

export interface BlockGraphValidationResult {
  valid: boolean
  errors: string[]
}

export function validateBlockGraphIR(graph: BlockGraphIR): BlockGraphValidationResult {
  const errors: string[] = []
  if (!graph.towers || graph.towers.length === 0) {
    errors.push('BlockGraphIR must define at least one tower.')
  }
  const nodeIds = new Set<string>()
  for (const node of graph.nodes) {
    if (!node.id) {
      errors.push('BlockGraphNode missing id.')
      continue
    }
    if (nodeIds.has(node.id)) {
      errors.push(`Duplicate BlockGraphNode id '${node.id}'.`)
    }
    nodeIds.add(node.id)
    if (!node.ports || !Array.isArray(node.ports.in) || !Array.isArray(node.ports.out)) {
      errors.push(`BlockGraphNode '${node.id}' missing valid BlockPortSpec.`)
    }
  }
  const towerIds = new Set(graph.towers.map(t => t.id))
  for (const node of graph.nodes) {
    if (!towerIds.has(node.towerId)) {
      errors.push(`BlockGraphNode '${node.id}' references unknown towerId '${node.towerId}'.`)
    }
  }
  const edgeIds = new Set<string>()
  for (const edge of graph.edges) {
    if (edgeIds.has(edge.id)) {
      errors.push(`Duplicate BlockGraphEdge id '${edge.id}'.`)
    }
    edgeIds.add(edge.id)
    if (!nodeIds.has(edge.source)) {
      errors.push(`Orphan edge '${edge.id}': missing source '${edge.source}'.`)
    }
    if (!nodeIds.has(edge.target)) {
      errors.push(`Orphan edge '${edge.id}': missing target '${edge.target}'.`)
    }
  }
  return { valid: errors.length === 0, errors }
}

export function findBlockTower(
  graph: BlockGraphIR | null | undefined,
  role: BlockTowerRole
): BlockGraphTower | null {
  if (!graph) return null
  return graph.towers.find(t => t.role === role) ?? null
}

export function findPrimaryTextTower(
  graph: BlockGraphIR | null | undefined
): BlockGraphTower | null {
  if (!graph) return null
  return findBlockTower(graph, 'decoder') ?? findBlockTower(graph, 'encoder')
}

export function findBlockNode(
  graph: BlockGraphIR | null | undefined,
  nodeId: string
): BlockGraphNode | null {
  if (!graph) return null
  return graph.nodes.find(n => n.id === nodeId) ?? null
}
