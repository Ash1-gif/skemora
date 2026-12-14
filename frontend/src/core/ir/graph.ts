/**
 * Core IR: Graph & Model Intermediate Representation (`src/core/ir/graph.ts`).
 * Driven strictly by SafeTensors manifests & topologies with zero `config.json` or UI imports.
 */
import type { SafeTensorsManifestSource } from './manifest'

export type DetailPreset = 1 | 2 | 3

export type NodeRole =
  | 'input'
  | 'embedding'
  | 'norm'
  | 'attention'
  | 'mixer'
  | 'router'
  | 'ffn'
  | 'activation'
  | 'residual'
  | 'head'
  | 'auxiliary'
  | 'group'

export type CurationLevel = 'curated' | 'subfamily' | 'family'

export type EdgeKind = 'data' | 'residual' | 'control' | 'routing'

export interface ClaimedTensorRef {
  name: string
  shape?: number[]
  dtype?: string
  shard?: string
  numel?: number | null
}

export interface ComputedModelMetrics {
  totalParams: number | null
  activeParams: number | null
  totalSizeBytes?: number | null
  dModel?: number | null
  numLayers: number
  numHeads?: number | null
  numKvHeads?: number | null
  headDim?: number | null
  intermediateSize?: number | null
  vocabSize?: number | null
  ffnExpansionRatio?: number | null
  gqaGroupRatio?: number | null
  kvCacheBytesPerToken?: number | null
  routedExperts?: number | null
  sharedExperts?: number | null
  isQuantizedFp8?: boolean
  extra?: Record<string, string | number>
}

export interface GraphNode {
  id: string
  parentId?: string
  role: NodeRole
  label: string
  sublabel?: string
  minPreset: DetailPreset
  collapsible?: boolean
  defaultExpanded?: boolean
  tensorIn?: string
  tensorOut?: string
  formulaLatex?: string
  safeTensorPatterns?: string[]
  claimedTensors?: ClaimedTensorRef[]
  badges?: string[]
  metadata?: Record<string, unknown>
}

export interface GraphEdge {
  id: string
  source: string
  target: string
  kind: EdgeKind
  tensorShapeLabel?: string
  minPreset: DetailPreset
}

export interface LayerBlockVariant {
  id: string
  label: string
  summary?: string
  layerIndices: number[]
  fingerprint?: string
  slotTraits: Record<string, string>
  slotOverrides?: Record<string, string | { traitId: string; options?: Record<string, unknown> }>
  metadata?: Record<string, unknown>
}

export interface ModelGraphIR {
  modelId: string
  displayName: string
  familyId: string
  subFamilyId: string
  curationLevel: CurationLevel
  manifestSource: SafeTensorsManifestSource
  metrics: ComputedModelMetrics
  variants: LayerBlockVariant[]
  layerMap: number[]
  nodes: GraphNode[]
  edges: GraphEdge[]
  claimedTensors: string[]
  unmappedTensors: string[]
  tensorCoveragePct: number
  warnings: string[]
}

export interface UnsupportedModelState {
  modelId?: string
  status: 'unsupported'
  reason: string
  tensorSummary: {
    totalTensors: number
    totalSizeBytes?: number | null
    hasShapes: boolean
    topPrefixes: string[]
  }
  detectedLayerCount: number
  sampleKeys: string[]
  closestFamilyId?: string
  closestFamilySuggestions?: Array<{
    familyId: string
    subFamilyId?: string
    confidence: number
    reason: string
  }>
}

export interface ValidationResult<T> {
  ok: boolean
  value?: T
  errors: string[]
}

const VALID_ROLES: ReadonlySet<NodeRole> = new Set([
  'input',
  'embedding',
  'norm',
  'attention',
  'mixer',
  'router',
  'ffn',
  'activation',
  'residual',
  'head',
  'auxiliary',
  'group',
])

const VALID_EDGE_KINDS: ReadonlySet<EdgeKind> = new Set(['data', 'residual', 'control', 'routing'])
const VALID_CURATION: ReadonlySet<CurationLevel> = new Set(['curated', 'subfamily', 'family'])

export function isDetailPreset(v: unknown): v is DetailPreset {
  return v === 1 || v === 2 || v === 3
}

export function isNonEmptyString(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0
}

export function validateGraphNode(raw: unknown, idx = 0): ValidationResult<GraphNode> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: [`nodes[${idx}]: must be an object`] }
  }
  const n = raw as Record<string, unknown>
  if (!isNonEmptyString(n.id)) errors.push(`nodes[${idx}].id must be a non-empty string`)
  if (!isNonEmptyString(n.label)) errors.push(`nodes[${idx}].label must be a non-empty string`)
  if (!VALID_ROLES.has(n.role as NodeRole)) errors.push(`nodes[${idx}].role '${String(n.role)}' is invalid`)
  if (!isDetailPreset(n.minPreset)) errors.push(`nodes[${idx}].minPreset must be 1, 2, or 3`)
  return errors.length === 0 ? { ok: true, value: raw as GraphNode, errors: [] } : { ok: false, errors }
}

export function validateGraphEdge(raw: unknown, idx = 0): ValidationResult<GraphEdge> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: [`edges[${idx}]: must be an object`] }
  }
  const e = raw as Record<string, unknown>
  if (!isNonEmptyString(e.id)) errors.push(`edges[${idx}].id must be a non-empty string`)
  if (!isNonEmptyString(e.source)) errors.push(`edges[${idx}].source must be a non-empty string`)
  if (!isNonEmptyString(e.target)) errors.push(`edges[${idx}].target must be a non-empty string`)
  if (!VALID_EDGE_KINDS.has(e.kind as EdgeKind)) errors.push(`edges[${idx}].kind '${String(e.kind)}' is invalid`)
  if (!isDetailPreset(e.minPreset)) errors.push(`edges[${idx}].minPreset must be 1, 2, or 3`)
  return errors.length === 0 ? { ok: true, value: raw as GraphEdge, errors: [] } : { ok: false, errors }
}

export function validateModelGraphIR(raw: unknown): ValidationResult<ModelGraphIR> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['ModelGraphIR must be an object'] }
  }
  const g = raw as Record<string, unknown>
  for (const field of ['modelId', 'displayName', 'familyId', 'subFamilyId'] as const) {
    if (!isNonEmptyString(g[field])) errors.push(`${field} must be a non-empty string`)
  }
  if (!VALID_CURATION.has(g.curationLevel as CurationLevel)) {
    errors.push(`curationLevel '${String(g.curationLevel)}' must be curated | subfamily | family`)
  }
  if (
    g.manifestSource !== 'index_json' &&
    g.manifestSource !== 'single_header' &&
    g.manifestSource !== 'multi_component_index' &&
    g.manifestSource !== 'declarative_classical'
  ) {
    errors.push(`manifestSource '${String(g.manifestSource)}' must be a valid SafeTensorsManifestSource`)
  }
  if (!g.metrics || typeof g.metrics !== 'object') errors.push('metrics must be an object')
  if (!Array.isArray(g.variants)) errors.push('variants must be an array')
  if (!Array.isArray(g.layerMap)) errors.push('layerMap must be an array')
  if (!Array.isArray(g.nodes)) errors.push('nodes must be an array')
  if (!Array.isArray(g.edges)) errors.push('edges must be an array')
  if (!Array.isArray(g.claimedTensors)) errors.push('claimedTensors must be an array')
  if (!Array.isArray(g.unmappedTensors)) errors.push('unmappedTensors must be an array')
  if (typeof g.tensorCoveragePct !== 'number' || g.tensorCoveragePct < 0 || g.tensorCoveragePct > 100) {
    errors.push('tensorCoveragePct must be between 0 and 100')
  }
  if (!Array.isArray(g.warnings)) errors.push('warnings must be an array')

  const nodeIds = new Set<string>()
  if (Array.isArray(g.nodes)) {
    g.nodes.forEach((node, i) => {
      const res = validateGraphNode(node, i)
      if (!res.ok) errors.push(...res.errors)
      else if (nodeIds.has(res.value!.id)) errors.push(`duplicate node id '${res.value!.id}'`)
      else nodeIds.add(res.value!.id)
    })
  }

  if (Array.isArray(g.edges)) {
    g.edges.forEach((edge, i) => {
      const res = validateGraphEdge(edge, i)
      if (!res.ok) errors.push(...res.errors)
      else {
        if (!nodeIds.has(res.value!.source)) errors.push(`edges[${i}].source '${res.value!.source}' does not exist in nodes`)
        if (!nodeIds.has(res.value!.target)) errors.push(`edges[${i}].target '${res.value!.target}' does not exist in nodes`)
      }
    })
  }

  if (Array.isArray(g.variants) && Array.isArray(g.layerMap)) {
    const vCount = g.variants.length
    g.layerMap.forEach((vIdx, l) => {
      if (typeof vIdx !== 'number' || vIdx < 0 || vIdx >= vCount) {
        errors.push(`layerMap[${l}] references out-of-range variant index ${String(vIdx)}`)
      }
    })
  }

  return errors.length === 0 ? { ok: true, value: raw as ModelGraphIR, errors: [] } : { ok: false, errors }
}

export function validateUnsupportedModelState(raw: unknown): ValidationResult<UnsupportedModelState> {
  const errors: string[] = []
  if (!raw || typeof raw !== 'object') return { ok: false, errors: ['UnsupportedModelState must be an object'] }
  const u = raw as Record<string, unknown>
  if (u.status !== 'unsupported') errors.push(`status '${String(u.status)}' must be 'unsupported'`)
  if (!isNonEmptyString(u.reason)) errors.push('reason must be a non-empty string')
  if (!u.tensorSummary || typeof u.tensorSummary !== 'object') errors.push('tensorSummary must be an object')
  if (typeof u.detectedLayerCount !== 'number' || u.detectedLayerCount < 0) errors.push('detectedLayerCount must be >= 0')
  if (!Array.isArray(u.sampleKeys)) errors.push('sampleKeys must be an array')
  return errors.length === 0 ? { ok: true, value: raw as UnsupportedModelState, errors: [] } : { ok: false, errors }
}
