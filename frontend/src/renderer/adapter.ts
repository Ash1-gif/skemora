/**
 * Unified SafeTensors IR Renderer Adapter (`src/renderer/adapter.ts`).
 * Bridges compiled ModelGraphIR + StoryboardIR directly into Raschka ArchSpec, SemanticNode tree,
 * Weight Inspector TensorRefs, Layer Selector variants, Focus Mode, Presets 1/2/3, 4-Mode SVG Export,
 * and Live Explanation WalkthroughSteps — with zero `config.json` dependency.
 */
import type {
  ClaimedTensorRef,
  GraphNode,
  ModelGraphIR,
  SafeTensorsManifest,
  StoryboardIR,
  TensorTopology,
} from '../core/ir'
import type { ArchSpec, AttentionKind, ModelModality, MoE } from '../engine/spec'
import type {
  ConcreteTopologyEdge,
  ConcreteTopologyNode,
  DomainFamilyId,
  SubfamilyEngineIR,
  TopologyStageOpKind,
} from '../engine/domains/types'
import type { TraitCategory, TraitInsight } from '../engine/traits/types'
import { computeDiagramLayout } from '../engine/semantic/layout'
import { renderSemanticDiagram } from '../engine/semantic/render'
import { buildSemanticTree } from '../engine/semantic/tree'
import type { DiagramLayout, SemanticNode, WorkspaceState } from '../engine/semantic/types'
import type { FlowStage } from '../engine/semantic/flowSimulation'
import type { WalkthroughStep } from '../engine/semantic/walkthroughSteps'
import type { StageNarration } from '../visualization/diagram/scene3dNarration'
import type { TensorInfo, TensorRef } from '../graph/types'
import {
  storyboardToFlowStages,
  storyboardToStageNarrations,
  storyboardToWalkthroughStepsFromIR,
} from '../core/explainer'

export type ExportRenderMode = 'workspace' | 'preset1' | 'preset2' | 'preset3'

export interface LayerSelectorOption {
  layerIndex: number
  variantId: string
  label: string
  layerType: string
  isSelected: boolean
}

export interface AdaptedModelView {
  spec: ArchSpec
  graph: ModelGraphIR
  storyboard: StoryboardIR
  tensors: TensorInfo[]
  semanticTree: SemanticNode
  walkthroughSteps: WalkthroughStep[]
  flowStages: FlowStage[]
  stageNarrations: StageNarration[]
  layerOptions: LayerSelectorOption[]
  nodeTensorsById: Record<string, ClaimedTensorRef[]>
  computeLayout: (stateOverrides?: Partial<WorkspaceState>) => DiagramLayout
  renderSvg: (stateOverrides?: Partial<WorkspaceState>, interactive?: boolean) => string
  exportAll4Modes: (workspaceOverrides?: Partial<WorkspaceState>) => Record<ExportRenderMode, { layout: DiagramLayout; svg: string }>
}

function dtypeBytes(dtype?: string | null): number {
  const d = (dtype ?? '').toUpperCase()
  if (d === 'F32' || d === 'I32' || d === 'U32') return 4
  if (d === 'F64' || d === 'I64' || d === 'U64') return 8
  if (d.startsWith('F8') || d === 'I8' || d === 'U8' || d === 'BOOL') return 1
  return 2
}

function inferLayerFromKey(key: string): number | null {
  const m = /(?:^|\.)(?:layers|h|block|blocks|encoder\.layer|decoder\.layer|transformer_blocks)\.(\d+)\./.exec(key)
  return m ? Number(m[1]) : null
}

function inferCategoryFromKey(key: string): { module: string; category: string } {
  const lower = key.toLowerCase()
  if (lower.includes('embed_tokens') || lower.includes('wte') || lower.includes('patch_embed')) {
    return { module: 'embed', category: 'embedding' }
  }
  if (lower.includes('lm_head') || lower.includes('proj_out') || lower.includes('classifier')) {
    return { module: 'head', category: 'head' }
  }
  if (lower.includes('linear_attn')) {
    return { module: 'linear_attn', category: 'attention' }
  }
  if (lower.includes('self_attn') || lower.includes('q_proj') || lower.includes('kv_a_proj')) {
    return { module: 'self_attn', category: 'attention' }
  }
  if (lower.includes('experts') || lower.includes('gate.weight')) {
    return { module: 'mlp', category: 'moe' }
  }
  if (lower.includes('mlp') || lower.includes('gate_proj') || lower.includes('fc1')) {
    return { module: 'mlp', category: 'ffn' }
  }
  if (lower.includes('norm') || lower.includes('ln_')) {
    return { module: 'norm', category: 'norm' }
  }
  return { module: 'other', category: 'other' }
}

/**
 * Extracts `TensorInfo[]` from `manifest` / `topology` + `ModelGraphIR.claimedTensors`
 * so Weight Inspector always displays verified SafeTensors keys and shapes.
 */
export function modelGraphIRToTensorInfos(
  ir: ModelGraphIR,
  manifest?: SafeTensorsManifest,
  topology?: TensorTopology
): TensorInfo[] {
  const byName = new Map<string, TensorInfo>()

  if (topology) {
    for (const rec of topology.allTensors) {
      const { module, category } = inferCategoryFromKey(rec.key)
      const expertMatch = /\.experts\.(\d+)\./.exec(rec.key)
      const b = dtypeBytes(rec.dtype)
      byName.set(rec.key, {
        name: rec.key,
        shape: rec.shape ?? null,
        dtype: rec.dtype ?? null,
        numel: rec.numel ?? null,
        bytes: rec.numel ? rec.numel * b : null,
        shard: rec.shard,
        layer: rec.layerIndex ?? null,
        module,
        category,
        expert: expertMatch ? Number(expertMatch[1]) : null,
        is_verified_shape: Boolean(rec.shape && rec.shape.length > 0),
      })
    }
  } else if (manifest) {
    for (const [key, shard] of Object.entries(manifest.weightMap)) {
      const meta = manifest.tensorMeta?.[key]
      const numel = meta?.shape ? meta.shape.reduce((a, b) => a * b, 1) : null
      const { module, category } = inferCategoryFromKey(key)
      const expertMatch = /\.experts\.(\d+)\./.exec(key)
      byName.set(key, {
        name: key,
        shape: meta?.shape ?? null,
        dtype: meta?.dtype ?? null,
        numel,
        bytes: numel ? numel * dtypeBytes(meta?.dtype) : null,
        shard,
        layer: inferLayerFromKey(key),
        module,
        category,
        expert: expertMatch ? Number(expertMatch[1]) : null,
        is_verified_shape: Boolean(meta?.shape && meta.shape.length > 0),
      })
    }
  }

  for (const node of ir.nodes) {
    for (const ref of node.claimedTensors ?? []) {
      if (byName.has(ref.name)) continue
      const { module, category } = inferCategoryFromKey(ref.name)
      byName.set(ref.name, {
        name: ref.name,
        shape: ref.shape ?? null,
        dtype: ref.dtype ?? null,
        numel: ref.numel ?? null,
        bytes: ref.numel ? ref.numel * dtypeBytes(ref.dtype) : null,
        shard: ref.shard ?? 'model.safetensors',
        layer: inferLayerFromKey(ref.name),
        module,
        category,
        expert: null,
        is_verified_shape: Boolean(ref.shape && ref.shape.length > 0),
      })
    }
  }

  return Array.from(byName.values())
}

function mapFamilyToModality(familyId: string): ModelModality {
  if (familyId === 'vision') return 'vision'
  if (familyId === 'multimodal') return 'vlm'
  return 'llm'
}

function resolveAttentionKindFromIR(ir: ModelGraphIR): AttentionKind {
  const allSlotTraits = ir.variants.flatMap(v => Object.values(v.slotTraits))
  if (allSlotTraits.includes('attn.mla')) return 'MLA'
  if (allSlotTraits.includes('attn.mqa')) return 'MQA'
  if (ir.metrics.numHeads && ir.metrics.numKvHeads && ir.metrics.numHeads === ir.metrics.numKvHeads) {
    return 'MHA'
  }
  if (allSlotTraits.includes('attn.gqa') || (ir.metrics.gqaGroupRatio && ir.metrics.gqaGroupRatio > 1)) {
    return 'GQA'
  }
  return 'MHA'
}

function mapTraitCategory(slotId: string): TraitCategory {
  if (slotId.includes('attn') || slotId.includes('attention') || slotId.includes('mixer')) return 'attention'
  if (slotId.includes('norm')) return 'norm'
  if (slotId.includes('pos')) return 'position'
  if (slotId.includes('ffn')) return 'ffn'
  if (slotId.includes('head')) return 'head'
  return 'attention'
}

export function modelGraphIRToSubfamilyGraph(ir: ModelGraphIR): SubfamilyEngineIR {
  const familyId = ir.familyId as DomainFamilyId
  const childrenByParent = new Map<string, GraphNode[]>()
  for (const n of ir.nodes) {
    if (n.parentId) {
      const list = childrenByParent.get(n.parentId) ?? []
      list.push(n)
      childrenByParent.set(n.parentId, list)
    }
  }

  const mapRoleToOpKind = (role: GraphNode['role']): TopologyStageOpKind => {
    switch (role) {
      case 'embedding':
      case 'input':
        return 'embed'
      case 'attention':
        return 'attention'
      case 'mixer':
        return 'ssm'
      case 'router':
        return 'moe'
      case 'head':
        return 'head'
      case 'auxiliary':
        return 'projector'
      default:
        return 'mlp'
    }
  }

  // Emit top-level skeleton stages + expanded variant/patch sub-nodes directly for composable 2D/3D layout
  const topNodes = ir.nodes.filter(n => !n.parentId && n.id !== 'input' && n.id !== 'output')
  const concreteNodes: ConcreteTopologyNode[] = []

  const expandIntoTopLevel = (n: GraphNode, col: 'left' | 'center' | 'right', repeatCount = 1) => {
    const subNodes = childrenByParent.get(n.id) ?? []
    const isPatch = n.id.startsWith('patch.')
    const column: 'left' | 'center' | 'right' =
      isPatch || n.role === 'auxiliary' ? 'right' : n.id === 'mm_tower' || n.id === 'mm_projector' ? 'left' : col

    const innerBlocks = subNodes.map(ch => ({
      idSuffix: ch.id.replace(/[^A-Za-z0-9_]+/g, '_'),
      label: ch.label.split('(')[0].trim().slice(0, 20),
      sublabel: ch.sublabel ?? ch.badges?.[0],
      kind: (ch.role === 'attention'
        ? 'attn'
        : ch.role === 'router'
          ? 'moe'
          : ch.role === 'norm'
            ? 'norm'
            : ch.role === 'mixer'
              ? 'conv'
              : ch.role === 'embedding' || ch.role === 'head'
                ? 'proj'
                : 'ffn') as 'norm' | 'attn' | 'ffn' | 'moe' | 'conv' | 'proj',
      shape: ch.tensorOut ?? ch.tensorIn,
      expandable: true,
    }))

    const derivedShape =
      n.tensorOut ??
      n.tensorIn ??
      subNodes.find(s => s.tensorOut)?.tensorOut ??
      subNodes.find(s => s.tensorIn)?.tensorIn ??
      (ir.metrics.dModel ? `[B, N, ${ir.metrics.dModel}]` : '[B, N, D]')

    const tooltip = typeof n.metadata?.tooltip === 'string' ? n.metadata.tooltip : undefined
    concreteNodes.push({
      id: n.id,
      label: n.label,
      badge: n.badges?.[0] ?? n.role.toUpperCase(),
      opKind: mapRoleToOpKind(n.role),
      column,
      repeatCount,
      shapeStr: derivedShape,
      dimSummary: n.sublabel ?? (n.badges?.join(' · ') || n.role),
      formula: n.formulaLatex ?? '',
      summary: [n.sublabel, tooltip, n.badges?.join(', ')].filter(Boolean).join(' — ') || n.label,
      subModules: subNodes.map(ch => ch.label),
      tensorPatterns: n.safeTensorPatterns ?? [],
      previewKind: n.role === 'attention' ? 'bidirectional' : n.role === 'router' ? 'moe' : n.role === 'head' ? 'head' : 'ffn',
      params: null,
      verifiedParams: null,
      paramSource: n.claimedTensors?.some(t => t.shape?.length) ? 'safetensors' : 'partial',
      innerBlocks: innerBlocks.length > 0 ? innerBlocks : undefined,
      callout: tooltip ?? (n.badges && n.badges.length > 0 ? n.badges.join(' · ') : undefined),
    })
  }

  // Forward topological ordering: stem -> mm_tower -> mm_projector -> backbone variants -> aux_cond -> head -> patch branches
  const ORDER_RANK: Record<string, number> = {
    stem: 1,
    mm_tower: 2,
    mm_projector: 3,
    backbone: 4,
    aux_cond: 5,
    head: 6,
  }
  const orderedTop = [...topNodes].sort((a, b) => (ORDER_RANK[a.id] ?? 7) - (ORDER_RANK[b.id] ?? 7))

  for (const top of orderedTop) {
    if (top.id === 'backbone') {
      const variantNodes = childrenByParent.get('backbone') ?? []
      if (variantNodes.length > 0) {
        variantNodes.forEach((vn, idx) => {
          const rep = ir.variants[idx]?.layerIndices.length ?? Math.max(1, ir.metrics.numLayers)
          const mergedBadges = [...(vn.badges ?? []), ...(top.badges ?? [])]
          const mergedTooltip = vn.metadata?.tooltip ?? top.metadata?.tooltip
          const enrichedVn: GraphNode = {
            ...vn,
            ...(mergedBadges.length > 0 ? { badges: mergedBadges } : {}),
            ...(mergedTooltip ? { metadata: { ...(vn.metadata ?? {}), tooltip: mergedTooltip } } : {}),
          }
          expandIntoTopLevel(enrichedVn, 'center', rep)
        })
        continue
      }
    }
    expandIntoTopLevel(top, 'center', 1)
  }

  const emittedIds = new Set(concreteNodes.map(c => c.id))
  const edges: ConcreteTopologyEdge[] = []
  const remapEndpoint = (id: string): string | null => {
    if (emittedIds.has(id)) return id
    if (id === 'backbone') {
      const v0 = ir.variants[0]?.id
      if (v0 && emittedIds.has(v0)) return v0
    }
    const node = ir.nodes.find(n => n.id === id)
    if (node?.parentId && emittedIds.has(node.parentId)) return node.parentId
    return null
  }
  for (const e of ir.edges) {
    const from = remapEndpoint(e.source)
    const to = remapEndpoint(e.target)
    if (from && to && from !== to && !edges.some(x => x.from === from && x.to === to)) {
      edges.push({
        from,
        to,
        label: e.tensorShapeLabel,
        dashed: e.kind === 'control' || e.kind === 'routing',
      })
    }
  }
  if (edges.length === 0 && concreteNodes.length > 1) {
    for (let i = 0; i < concreteNodes.length - 1; i++) {
      edges.push({ from: concreteNodes[i].id, to: concreteNodes[i + 1].id })
    }
  }

  const inNode = ir.nodes.find(n => n.id === 'input')
  const outNode = ir.nodes.find(n => n.id === 'output')
  return {
    domainFamily: familyId,
    domainLabel: familyId.replace(/_/g, ' '),
    subfamilyId: ir.subFamilyId,
    subfamilyTitle: ir.displayName,
    inputLabel: inNode?.label ?? 'Model Input',
    outputLabel: outNode?.label ?? 'Model Output',
    nodes: concreteNodes,
    edges,
    customLiveFocus: `${ir.displayName} (${ir.variants.length} variant${ir.variants.length === 1 ? '' : 's'}, ${ir.tensorCoveragePct}% SafeTensors mapped)`,
  }
}

export function modelGraphIRToArchSpec(
  ir: ModelGraphIR,
  manifest?: SafeTensorsManifest
): ArchSpec {
  const m = ir.metrics
  const attnKind = resolveAttentionKindFromIR(ir)
  const hasQkNorm = ir.variants.some(v => Object.values(v.slotTraits).includes('norm.qk_norm'))
  const hasDeltaNet = ir.variants.some(v => Object.values(v.slotTraits).includes('attn.linear_deltanet'))
  const hasAttnBias = ir.claimedTensors.some(k => /(?:q_proj|k_proj|v_proj)\.bias$/i.test(k))
  const hasSwiGlu = ir.variants.some(v => {
    const f = v.slotTraits.ffn ?? ''
    return f === 'ffn.swiglu' || f.startsWith('ffn.moe')
  })
  const hasGeGlu = ir.variants.some(v => v.slotTraits.ffn === 'ffn.geglu')
  const hasNormBias = ir.claimedTensors.some(k => /(?:layernorm|ln_\d+)\.bias$/i.test(k))
  const hasTiedHead =
    !ir.claimedTensors.some(k => /(?:^|\.)lm_head\.weight$/i.test(k)) &&
    ir.claimedTensors.some(k => /(?:embed_tokens|wte)\.weight$/i.test(k))

  const numLayers = Math.max(1, m.numLayers)
  const dModel = m.dModel ?? 0
  const headDim = m.headDim ?? (dModel > 0 && m.numHeads ? Math.round(dModel / m.numHeads) : 64)
  const numHeads = Math.max(1, m.numHeads ?? (dModel > 0 ? Math.max(1, Math.round(dModel / headDim)) : 1))
  const numKvHeads = Math.max(1, m.numKvHeads ?? numHeads)

  const denseVariantLayers = new Set<number>()
  let hasAnyMoeVariant = false
  const layerTypes: string[] = []
  for (let i = 0; i < numLayers; i++) {
    const vIdx = ir.layerMap[i] ?? 0
    const v = ir.variants[vIdx] ?? ir.variants[0]
    const ffnTrait = v?.slotTraits.ffn ?? ''
    const attnTrait = v?.slotTraits.attention ?? ''
    const isMoeV = ffnTrait.startsWith('ffn.moe')
    if (isMoeV) hasAnyMoeVariant = true
    else denseVariantLayers.add(i)

    if (attnTrait === 'attn.linear_deltanet') {
      layerTypes.push(isMoeV ? 'linear_attention_moe' : 'linear_attention')
    } else if (isMoeV) {
      layerTypes.push('moe')
    } else if (m.routedExperts && m.routedExperts > 1) {
      layerTypes.push('dense')
    } else {
      layerTypes.push('full_attention')
    }
  }

  let densePrefixCount = 0
  if (hasAnyMoeVariant) {
    for (let i = 0; i < numLayers; i++) {
      if (denseVariantLayers.has(i)) densePrefixCount++
      else break
    }
  }

  const moeSpec: MoE | null =
    m.routedExperts && m.routedExperts > 1
      ? {
          num_experts: m.routedExperts,
          experts_per_tok: m.routedExperts >= 64 ? 8 : 2,
          shared_experts: m.sharedExperts ?? 0,
          moe_intermediate_size: Number(m.extra?.moeIntermediateSize ?? m.intermediateSize ?? 0),
          shared_expert_intermediate_size:
            typeof m.extra?.sharedExpertIntermediateSize === 'number'
              ? m.extra.sharedExpertIntermediateSize
              : null,
          dense_layers: densePrefixCount,
          mlp_only_layers: Array.from(denseVariantLayers).sort((a, b) => a - b),
        }
      : null

  const hasShapes = Boolean(manifest?.tensorMeta && Object.keys(manifest.tensorMeta).length > 0)
  const totalParams = m.totalParams ?? 0
  const activeParams = m.activeParams ?? totalParams
  const vocabSize = m.vocabSize ?? null
  const embedParams = vocabSize && dModel ? vocabSize * dModel : 0

  const kvPerTok =
    m.kvCacheBytesPerToken ??
    (attnKind === 'MLA'
      ? 2 * numLayers * (512 + 64)
      : 2 * numLayers * numKvHeads * headDim * 2)

  const atomicTraits: TraitInsight[] = ir.variants.flatMap(v =>
    Object.entries(v.slotTraits).map(([slotId, traitId]) => ({
      traitId,
      category: mapTraitCategory(slotId),
      title: `${v.label}: ${traitId}`,
      metricBadge: traitId,
      contrastSummary: `Derived from SafeTensors topology (${v.layerIndices.length} layer(s)).`,
      formula: '',
      metrics: { layers: v.layerIndices.length },
    }))
  )

  return {
    name: ir.modelId,
    model_type: ir.subFamilyId,
    architecture: ir.displayName,
    modality: mapFamilyToModality(ir.familyId),
    param_source: hasShapes ? 'safetensors' : 'partial',
    hidden_size: dModel,
    num_layers: numLayers,
    vocab_size: vocabSize,
    context_length: attnKind === 'MLA' || hasQkNorm ? 131072 : 32768,
    intermediate_size: m.intermediateSize ?? 0,
    activation: hasSwiGlu ? 'silu' : hasGeGlu ? 'gelu_pytorch_tanh' : 'gelu',
    is_gated_mlp: hasSwiGlu || hasGeGlu,
    attention: {
      kind: attnKind,
      num_heads: numHeads,
      num_kv_heads: numKvHeads,
      head_dim: headDim,
      sliding_window: null,
      sliding_pattern: null,
      qk_norm: hasQkNorm,
      attention_bias: hasAttnBias,
      mla:
        attnKind === 'MLA'
          ? {
              q_lora_rank: 1536,
              kv_lora_rank: 512,
              qk_nope_head_dim: 128,
              qk_rope_head_dim: 64,
              v_head_dim: 128,
            }
          : null,
    },
    moe: moeSpec,
    norm_type: hasNormBias ? 'layernorm' : 'rmsnorm',
    norm_mode: 'pre',
    positional: ir.claimedTensors.some(k => /pos_embed|wpe/i.test(k)) ? 'learned' : 'rope',
    rope_theta: 1000000,
    hybrid_note: ir.variants.length > 1 ? `${ir.variants.length} SafeTensors-detected layer variants` : null,
    parallel_block: false,
    tied_embeddings: hasTiedHead,
    layer_types: layerTypes,
    delta: hasDeltaNet
      ? {
          keyHeads: 16,
          valueHeads: 32,
          keyDim: 128,
          valueDim: 128,
          kernel: 4,
          streams: null,
          indexBudget: null,
          tables: [],
        }
      : null,
    total_params: totalParams,
    active_params: activeParams,
    embed_params: embedParams,
    verified_params: hasShapes ? totalParams : null,
    estimated_params: !hasShapes && totalParams > 0 ? totalParams : null,
    kv_cache_per_token_bytes: kvPerTok,
    kv_cache_dtype: m.isQuantizedFp8 ? 'F8_E4M3' : 'BF16',
    kv_cache_dtype_assumed: !hasShapes,
    is_moe: Boolean(moeSpec),
    vision: null,
    projector: null,
    fusion: null,
    subfamilyGraph: ir.familyId !== 'text' ? modelGraphIRToSubfamilyGraph(ir) : null,
    atomicTraits,
    perLayerSchedule:
      ir.variants.length > 0
        ? {
            layerTypes,
            mlpLayerTypes: ir.variants.map(v => v.slotTraits.ffn ?? 'dense'),
            headsPerLayer: Array(numLayers).fill(numHeads),
            kvHeadsPerLayer: Array(numLayers).fill(numKvHeads),
            mtpLayerTypes: null,
            hasHeterogeneousSchedule: ir.variants.length > 1,
          }
        : null,
    quantization: m.isQuantizedFp8
      ? {
          method: 'FP8 Block Quantization',
          bits: 8,
        }
      : null,
    metadata_note: `SafeTensors IR (${ir.curationLevel}): ${ir.claimedTensors.length}/${ir.claimedTensors.length + ir.unmappedTensors.length} tensors mapped (${ir.tensorCoveragePct}%)`,
    verification: {
      status: hasShapes ? 'verified' : 'partial',
      verified_params: hasShapes ? totalParams : null,
      issues: [],
    },
  }
}

function attachClaimedTensorsToSemanticTree(
  tree: SemanticNode,
  ir: ModelGraphIR,
  tensorsByName: Map<string, TensorInfo>
): void {
  const irNodesByKindHint = {
    embed: ir.nodes.filter(n => n.role === 'embedding'),
    head: ir.nodes.filter(n => n.role === 'head'),
    attn: ir.nodes.filter(n => n.role === 'attention' || n.role === 'mixer'),
    ffn: ir.nodes.filter(n => n.role === 'ffn' || n.role === 'router'),
    norm: ir.nodes.filter(n => n.role === 'norm'),
  }

  const toTensorRefs = (refs?: ClaimedTensorRef[]): TensorRef[] =>
    (refs ?? []).map(r => {
      const full = tensorsByName.get(r.name)
      return {
        name: r.name,
        shape: r.shape ?? full?.shape ?? null,
        dtype: r.dtype ?? full?.dtype ?? null,
        numel: r.numel ?? full?.numel ?? null,
        bytes: full?.bytes ?? null,
        shard: r.shard ?? full?.shard ?? 'model.safetensors',
      }
    })

  const visit = (node: SemanticNode) => {
    const existingCount = node.tensors?.length ?? 0
    if (existingCount === 0) {
      let matchedIrNodes: GraphNode[] = []
      if (node.kind === 'embedding') matchedIrNodes = irNodesByKindHint.embed
      else if (node.kind === 'lm_head') matchedIrNodes = irNodesByKindHint.head
      else if (node.kind === 'attention') matchedIrNodes = irNodesByKindHint.attn
      else if (node.kind === 'ffn' || node.kind === 'moe') matchedIrNodes = irNodesByKindHint.ffn
      else if (node.kind === 'norm_1' || node.kind === 'norm_2' || node.kind === 'post_attn_norm' || node.kind === 'final_norm' || node.kind === 'qk_norm') matchedIrNodes = irNodesByKindHint.norm

      const merged: TensorRef[] = []
      const seen = new Set<string>()
      const extraBadges: string[] = []
      let tooltip: string | undefined
      for (const irN of matchedIrNodes) {
        if (irN.badges?.length) extraBadges.push(...irN.badges)
        if (!tooltip && typeof irN.metadata?.tooltip === 'string') tooltip = irN.metadata.tooltip
        for (const tr of toTensorRefs(irN.claimedTensors)) {
          if (!seen.has(tr.name)) {
            seen.add(tr.name)
            merged.push(tr)
          }
        }
      }
      if (merged.length > 0) {
        node.tensors = merged
      }
      if (extraBadges.length > 0) {
        node.badge = node.badge ? `${node.badge} · ${extraBadges[0]}` : extraBadges[0]
        node.details = { ...(node.details ?? {}), patchBadges: extraBadges, ...(tooltip ? { tooltip } : {}) }
      } else if (tooltip) {
        node.details = { ...(node.details ?? {}), tooltip }
      }
    }
    for (const child of node.children ?? []) {
      visit(child)
    }
  }
  visit(tree)

  // Preserve Layer-3 attached branches (e.g. patch.*.head.mtp) or added nodes inside SemanticNode tree
  const patchNodes = ir.nodes.filter(n => n.id.startsWith('patch.') && !n.parentId?.startsWith('patch.'))
  if (patchNodes.length > 0) {
    tree.children = tree.children ?? []
    for (const pn of patchNodes) {
      if (tree.children.some(c => c.id === pn.id)) continue
      tree.children.push({
        id: pn.id,
        kind: pn.role === 'head' ? 'lm_head' : 'structural_component',
        label: pn.label,
        sublabel: pn.sublabel,
        badge: pn.badges?.[0],
        tensors: toTensorRefs(pn.claimedTensors),
        is_expandable: false,
        default_detail_level: pn.minPreset,
        details: {
          patchBadges: pn.badges ?? [],
          formula: pn.formulaLatex,
          ...(typeof pn.metadata?.tooltip === 'string' ? { tooltip: pn.metadata.tooltip } : {}),
        },
      })
    }
  }
}

export const storyboardToWalkthroughSteps = storyboardToWalkthroughStepsFromIR

export function buildLayerSelectorOptions(ir: ModelGraphIR, selectedLayer = 0): LayerSelectorOption[] {
  const options: LayerSelectorOption[] = []
  const n = Math.max(1, ir.metrics.numLayers)
  for (let i = 0; i < n; i++) {
    const vIdx = ir.layerMap[i] ?? 0
    const variant = ir.variants[vIdx] ?? ir.variants[0]
    const ffnTrait = variant?.slotTraits.ffn ?? ''
    const attnTrait = variant?.slotTraits.attention ?? ''
    const tag =
      attnTrait === 'attn.linear_deltanet'
        ? 'DeltaNet'
        : attnTrait === 'attn.mla' && ffnTrait.startsWith('ffn.moe')
          ? 'MLA + MoE'
          : attnTrait === 'attn.mla'
            ? 'MLA'
            : ffnTrait.startsWith('ffn.moe')
              ? 'MoE'
              : 'Dense'
    options.push({
      layerIndex: i,
      variantId: variant?.id ?? `variant.${vIdx}`,
      label: `Layer ${i} (${tag})`,
      layerType: tag,
      isSelected: i === selectedLayer,
    })
  }
  return options
}

export function adaptModelGraphIR(
  bundle: {
    graph: ModelGraphIR
    storyboard: StoryboardIR
    topology?: TensorTopology
    manifest?: SafeTensorsManifest
  },
  options: { selectedLayer?: number; selectedVisionLayer?: number } = {}
): AdaptedModelView {
  const selectedLayer = options.selectedLayer ?? 0
  const selectedVisionLayer = options.selectedVisionLayer ?? 0

  const tensors = modelGraphIRToTensorInfos(bundle.graph, bundle.manifest, bundle.topology)
  const tensorsByName = new Map(tensors.map(t => [t.name, t]))
  const spec = modelGraphIRToArchSpec(bundle.graph, bundle.manifest)
  const semanticTree = buildSemanticTree(spec, tensors, selectedLayer, selectedVisionLayer)
  attachClaimedTensorsToSemanticTree(semanticTree, bundle.graph, tensorsByName)

  const walkthroughSteps = storyboardToWalkthroughStepsFromIR(bundle.graph, bundle.storyboard, tensorsByName)
  const flowStages = storyboardToFlowStages(bundle.storyboard, bundle.graph)
  const stageNarrations = storyboardToStageNarrations(bundle.storyboard, bundle.graph)
  const layerOptions = buildLayerSelectorOptions(bundle.graph, selectedLayer)

  const nodeTensorsById: Record<string, ClaimedTensorRef[]> = {}
  for (const node of bundle.graph.nodes) {
    if (node.claimedTensors && node.claimedTensors.length > 0) {
      nodeTensorsById[node.id] = node.claimedTensors
    }
  }

  const baseState = (overrides?: Partial<WorkspaceState>): WorkspaceState => ({
    preset: overrides?.preset ?? 2,
    expandedIds: overrides?.expandedIds ?? new Set<string>(),
    collapsedIds: overrides?.collapsedIds ?? new Set<string>(),
    selectedLayer: overrides?.selectedLayer ?? selectedLayer,
    selectedVisionLayer: overrides?.selectedVisionLayer ?? selectedVisionLayer,
    activeStage: overrides?.activeStage ?? 'all',
    selectedNodeId: overrides?.selectedNodeId ?? null,
    focusedNodeId: overrides?.focusedNodeId ?? null,
  })

  const computeLayout = (overrides?: Partial<WorkspaceState>): DiagramLayout => {
    return computeDiagramLayout(semanticTree, spec, baseState(overrides))
  }

  const renderSvg = (overrides?: Partial<WorkspaceState>, interactive = false): string => {
    const st = baseState(overrides)
    const layout = computeDiagramLayout(semanticTree, spec, st)
    return renderSemanticDiagram(layout, spec, st, {
      interactive,
      selectedNodeId: st.selectedNodeId,
      focusedNodeId: st.focusedNodeId,
    })
  }

  const exportAll4Modes = (
    workspaceOverrides?: Partial<WorkspaceState>
  ): Record<ExportRenderMode, { layout: DiagramLayout; svg: string }> => {
    const wsState = baseState(workspaceOverrides)
    const p1State = baseState({ ...workspaceOverrides, preset: 1, expandedIds: new Set(), collapsedIds: new Set(), focusedNodeId: null })
    const p2State = baseState({ ...workspaceOverrides, preset: 2, expandedIds: new Set(), collapsedIds: new Set(), focusedNodeId: null })
    const p3State = baseState({ ...workspaceOverrides, preset: 3, expandedIds: new Set(), collapsedIds: new Set(), focusedNodeId: null })

    const mk = (st: WorkspaceState) => {
      const layout = computeDiagramLayout(semanticTree, spec, st)
      const svg = renderSemanticDiagram(layout, spec, st, { interactive: false })
      return { layout, svg }
    }

    return {
      workspace: mk(wsState),
      preset1: mk(p1State),
      preset2: mk(p2State),
      preset3: mk(p3State),
    }
  }

  return {
    spec,
    graph: bundle.graph,
    storyboard: bundle.storyboard,
    tensors,
    semanticTree,
    walkthroughSteps,
    flowStages,
    stageNarrations,
    layerOptions,
    nodeTensorsById,
    computeLayout,
    renderSvg,
    exportAll4Modes,
  }
}
