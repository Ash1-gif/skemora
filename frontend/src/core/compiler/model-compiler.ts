/**
 * Pure SafeTensors-First Model Compiler (`src/core/compiler/model-compiler.ts`).
 * Compiles (SafeTensorsManifest, TensorTopology, FamilyBlueprint, SubFamilyRecipe?, CuratedModelRecord?)
 * into validated ModelGraphIR + linked StoryboardIR with full tensor coverage accounting.
 */
import type {
  ClaimedTensorRef,
  ComputedModelMetrics,
  CurationLevel,
  ExplanationBeat,
  FamilyBlueprint,
  GraphEdge,
  GraphNode,
  LayerBlockVariant,
  ModelGraphIR,
  SafeTensorsManifest,
  SlotAssignment,
  StoryboardIR,
  SubFamilyRecipe,
  TensorRecord,
  TensorTopology,
  TraitContext,
  CuratedModelRecord,
} from '../ir'
import { validateModelGraphIR, validateStoryboardIR } from '../ir'
import { getTrait, inferLayerTraitsFromTensors } from '../../traits'
import { applyExplanationPatches, applyGraphPatches, applyPreCompilePatches } from './patch-applier'

export interface CompileModelInput {
  modelId: string
  displayName?: string
  manifest: SafeTensorsManifest
  topology: TensorTopology
  family: FamilyBlueprint
  subFamily?: SubFamilyRecipe
  curatedRecord?: CuratedModelRecord
}

export interface CompiledModelBundle {
  graph: ModelGraphIR
  storyboard: StoryboardIR
}

function slotTraitIdOf(a: SlotAssignment): string {
  return typeof a === 'string' ? a : a.traitId
}

function slotOptionsOf(a: SlotAssignment): Record<string, unknown> | undefined {
  return typeof a === 'string' ? undefined : a.options
}

function toRefs(recs: TensorRecord[], cap = 64): ClaimedTensorRef[] {
  const out: ClaimedTensorRef[] = []
  const seen = new Set<string>()
  for (const r of recs) {
    if (seen.has(r.key)) continue
    seen.add(r.key)
    out.push({
      name: r.key,
      shape: r.shape,
      dtype: r.dtype,
      shard: r.shard,
      numel: r.numel,
    })
    if (out.length >= cap) break
  }
  return out
}

function defaultVariantSlotsForCluster(
  repTensors: TensorRecord[],
  subFamily?: SubFamilyRecipe,
  variantIdx = 0,
  totalVariants = 1
): { slots: Record<string, string>; options: Record<string, Record<string, unknown> | undefined> } {
  const inferred = inferLayerTraitsFromTensors(repTensors)
  const slots: Record<string, string> = {}
  const options: Record<string, Record<string, unknown> | undefined> = {}

  const explicitVariant =
    subFamily?.variantSlots[String(variantIdx)] ??
    (inferred.mixerTraitId === 'attn.linear_deltanet' ? subFamily?.variantSlots.deltanet : undefined) ??
    (inferred.ffnTraitId.startsWith('ffn.moe') ? subFamily?.variantSlots.moe : subFamily?.variantSlots.dense)

  const baseMap = explicitVariant ?? subFamily?.variantSlots.main

  if (baseMap) {
    for (const [slotId, assign] of Object.entries(baseMap)) {
      slots[slotId] = slotTraitIdOf(assign)
      options[slotId] = slotOptionsOf(assign)
    }
    // Adapt homogeneous `main` recipes cleanly across heterogeneous clusters (e.g. dense prefix + MoE, or hybrid DeltaNet + GQA)
    if (!explicitVariant && totalVariants > 1) {
      if (slots.attention && inferred.mixerTraitId === 'attn.linear_deltanet') {
        slots.attention = 'attn.linear_deltanet'
      }
      if (slots.ffn && inferred.ffnTraitId !== slots.ffn && (inferred.ffnTraitId.startsWith('ffn.moe') || inferred.ffnTraitId === 'ffn.swiglu')) {
        slots.ffn = inferred.ffnTraitId
      }
    }
  } else {
    slots.norm = inferred.normTraitId
    slots.attention = inferred.mixerTraitId
    slots.ffn = inferred.ffnTraitId
  }

  // Ensure QK-Norm is present if tensors explicitly contain q_norm/k_norm
  if (inferred.extraTraitIds.includes('norm.qk_norm') && !Object.values(slots).includes('norm.qk_norm')) {
    slots.qk_norm = 'norm.qk_norm'
  }
  if (!slots.position && inferred.extraTraitIds.includes('pos.rope_implicit')) {
    slots.position = 'pos.rope_implicit'
  }

  return { slots, options }
}

function estimateTopK(routedExperts: number, curated?: CuratedModelRecord): number {
  const spec = curated?.verifiedSpecs?.top_k ?? curated?.verifiedSpecs?.num_experts_per_tok
  if (typeof spec === 'number' && spec > 0) return spec
  if (routedExperts >= 128) return 8
  if (routedExperts >= 32) return 4
  return 2
}

export function compileModelFromManifest(input: CompileModelInput): CompiledModelBundle {
  const { modelId, manifest, topology, family, subFamily, curatedRecord } = input
  const displayName = input.displayName ?? curatedRecord?.displayName ?? modelId.split('/').pop() ?? modelId
  const curationLevel: CurationLevel = curatedRecord ? 'curated' : subFamily ? 'subfamily' : 'family'

  const warnings: string[] = []
  const claimedTensorSet = new Set<string>()
  const layerGroups = topology.layerGroups.length > 0
    ? topology.layerGroups
    : [{ variantId: 0, fingerprint: 'global_only', layerIndices: [], samplePrefix: '', relativeKeys: [], inferredLabel: 'Single Stage' }]

  // Resolve per-variant slot maps and initial human labels
  const rawVariantMaps = layerGroups.map((grp, idx) => {
    const repIdx = grp.layerIndices[0]
    const repTensors = repIdx !== undefined ? (topology.layerTensorsByIndex[repIdx] ?? []) : []
    return defaultVariantSlotsForCluster(repTensors, subFamily, idx, layerGroups.length)
  })

  const rawVariantSlots = rawVariantMaps.map(m => m.slots)
  const rawVariantLabels = layerGroups.map(grp => grp.inferredLabel)

  const patchedPre = applyPreCompilePatches(
    rawVariantSlots,
    rawVariantLabels,
    curatedRecord?.graphPatches
  )

  // 1. Build Layer-1 macro skeleton
  const skel = family.buildSkeleton({
    modelId,
    manifest,
    topology,
    variantCount: layerGroups.length,
  })

  const nodes: GraphNode[] = skel.nodes.map(n => ({ ...n }))
  const edges: GraphEdge[] = skel.edges.map(e => ({ ...e }))
  const nodeIds = new Set(nodes.map(n => n.id))

  // Track metrics extracted from traits + SafeTensors shapes
  const metricAccumulator: {
    dModel?: number
    numHeads?: number
    numKvHeads?: number
    headDim?: number
    intermediateSize?: number
    vocabSize?: number
    routedExperts?: number
    sharedExperts?: number
    moeIntermediateSize?: number
    sharedExpertIntermediateSize?: number
    isQuantizedFp8: boolean
  } = {
    isQuantizedFp8: topology.quantizedScaleKeys.length > 0 ||
      topology.allTensors.some(t => typeof t.dtype === 'string' && t.dtype.toUpperCase().startsWith('F8')),
  }

  const embedRec = topology.globalTensors.find(t => /(?:embed_tokens|word_embeddings|wte)\b/i.test(t.key))
  if (embedRec?.shape && embedRec.shape.length >= 2) {
    metricAccumulator.vocabSize = embedRec.shape[0]
    metricAccumulator.dModel = embedRec.shape[1]
  }

  // 2. Claim global tensors across stem / head / multimodal / auxiliary stages
  const globalPool = topology.globalTensors
  const stemNode = nodes.find(n => n.id === 'stem')
  const headNode = nodes.find(n => n.id === 'head')
  const mmTowerNode = nodes.find(n => n.id === 'mm_tower')
  const mmProjNode = nodes.find(n => n.id === 'mm_projector')

  const globalStemRecs = globalPool.filter(t =>
    /(?:embed_tokens|word_embeddings|wte|wpe|pos_embed|patch_embed|rotary_emb)/i.test(t.key)
  )
  const globalHeadRecs = globalPool.filter(t =>
    /(?:lm_head|output|classifier|proj_out|(?:^|\.)(?:model\.|decoder\.|encoder\.)?(?:norm|final_layernorm|ln_f)\.(?:weight|bias))/i.test(t.key)
  )
  const globalVisionRecs = globalPool.filter(t =>
    /(?:vision_tower|vision_model|visual\.|image_encoder|audio_tower|audio_encoder)/i.test(t.key)
  )
  const globalProjRecs = globalPool.filter(t =>
    /(?:multi_modal_projector|mm_projector|merger|qformer|resampler|time_emb)/i.test(t.key)
  )

  for (const r of [...globalStemRecs, ...globalHeadRecs, ...globalVisionRecs, ...globalProjRecs]) {
    claimedTensorSet.add(r.key)
  }
  if (stemNode && globalStemRecs.length > 0) {
    stemNode.claimedTensors = toRefs(globalStemRecs)
    if (embedRec?.shape && embedRec.shape.length >= 2) {
      stemNode.sublabel = `Vocab ${embedRec.shape[0].toLocaleString()} × D=${embedRec.shape[1]}`
    }
  }
  if (headNode && globalHeadRecs.length > 0) {
    headNode.claimedTensors = toRefs(globalHeadRecs)
  }
  if (mmTowerNode && globalVisionRecs.length > 0) {
    mmTowerNode.claimedTensors = toRefs(globalVisionRecs)
    mmTowerNode.sublabel = `${globalVisionRecs.length} encoder tensors`
  }
  if (mmProjNode && globalProjRecs.length > 0) {
    mmProjNode.claimedTensors = toRefs(globalProjRecs)
    mmProjNode.sublabel = `${globalProjRecs.length} connector tensors`
  }

  // Also invoke global traits (e.g. head.lm_untied, mm.patch_embed, etc.) for deep sublabels & shapes
  const defaultGlobals = family.defaultGlobalSlots ?? {}
  for (const [gSlot, gTraitId] of Object.entries(defaultGlobals)) {
    const tr = getTrait(gTraitId)
    if (!tr) continue
    const matched = tr.claimTensors(globalPool)
    for (const rec of Object.values(matched)) claimedTensorSet.add(rec.key)
    const gCtx: TraitContext = {
      slotId: gSlot,
      prefix: 'global.',
      matchedTensors: matched,
      allLayerTensors: globalPool,
      manifest,
      topology,
    }
    const ex = tr.extractMetrics(gCtx)
    if (typeof ex.vocabSize === 'number' && !metricAccumulator.vocabSize) metricAccumulator.vocabSize = ex.vocabSize
    if (typeof ex.dModel === 'number' && !metricAccumulator.dModel) metricAccumulator.dModel = ex.dModel
  }

  // 3. Compile each LayerBlockVariant inside `backbone`
  const compiledVariants: LayerBlockVariant[] = []
  const variantBeats: ExplanationBeat[] = []
  const seenTraitBeatKeys = new Set<string>()
  const variantRootId = (vIdx: number) => `variant.${vIdx}`

  layerGroups.forEach((grp, vIdx) => {
    const slotsMap = patchedPre.variantSlots[vIdx] ?? {}
    const vLabel = patchedPre.variantLabels[vIdx] ?? grp.inferredLabel
    const vGroupId = variantRootId(vIdx)

    compiledVariants.push({
      id: vGroupId,
      label: vLabel,
      summary: `${grp.layerIndices.length} layer(s)`,
      layerIndices: [...grp.layerIndices],
      fingerprint: grp.fingerprint,
      slotTraits: { ...slotsMap },
    })

    if (grp.layerIndices.length === 0) return

    const repLayerIdx = grp.layerIndices[0]
    const repLayerTensors = topology.layerTensorsByIndex[repLayerIdx] ?? []

    if (!nodeIds.has(vGroupId)) {
      nodes.push({
        id: vGroupId,
        parentId: 'backbone',
        role: 'group',
        label: vLabel,
        sublabel: `${grp.layerIndices.length}x blocks · Variant ${vIdx}`,
        minPreset: 1,
        collapsible: true,
        defaultExpanded: vIdx === 0,
      })
      nodeIds.add(vGroupId)
    }

    const orderedSlots = Object.entries(slotsMap)
    let prevExitNodeId: string | undefined

    for (const [slotId, traitId] of orderedSlots) {
      const trait = getTrait(traitId)
      if (!trait) {
        warnings.push(`Missing trait '${traitId}' for slot '${slotId}' on variant ${vIdx}`)
        continue
      }

      // Claim across ALL layers belonging to this heterogeneous variant so coverage is exact across depth
      for (const lIdx of grp.layerIndices) {
        const lt = topology.layerTensorsByIndex[lIdx] ?? []
        const mLayer = trait.claimTensors(lt)
        for (const rec of Object.values(mLayer)) {
          claimedTensorSet.add(rec.key)
        }
      }

      const matchedRep = trait.claimTensors(repLayerTensors)
      const traitCtx: TraitContext = {
        slotId,
        prefix: `v${vIdx}.`,
        matchedTensors: matchedRep,
        allLayerTensors: repLayerTensors,
        manifest,
        topology,
        variantId: vIdx,
        layerIndices: grp.layerIndices,
        slotOptions: rawVariantMaps[vIdx]?.options[slotId],
      }

      const ex = trait.extractMetrics(traitCtx)
      if (trait.id === 'norm.qk_norm' && typeof ex.dModel === 'number' && !metricAccumulator.headDim) {
        metricAccumulator.headDim = ex.dModel
      } else if (typeof ex.dModel === 'number' && !metricAccumulator.dModel) {
        metricAccumulator.dModel = ex.dModel
      }
      if (typeof ex.headDim === 'number' && !metricAccumulator.headDim) {
        metricAccumulator.headDim = ex.headDim
      }
      const qOut = typeof ex.qProjOut === 'number' ? ex.qProjOut : typeof ex.qOut === 'number' ? ex.qOut : undefined
      const kOut = typeof ex.kProjOut === 'number' ? ex.kProjOut : typeof ex.kOut === 'number' ? ex.kOut : undefined
      if (trait.id === 'attn.mla') {
        const oProj = repLayerTensors.find(t => /(?:^|\.)o_proj\.weight$/i.test(t.relativeKey) && t.shape?.length === 2)
        if (oProj?.shape) {
          metricAccumulator.headDim = 128
          metricAccumulator.numHeads = Math.max(1, Math.round(oProj.shape[1] / 128))
          metricAccumulator.numKvHeads = metricAccumulator.numHeads
        }
      } else if (qOut && kOut) {
        const qNormRec = repLayerTensors.find(t => /(?:^|\.)q_norm\.weight$/i.test(t.relativeKey) && t.shape?.length)
        const inferredHeadDim =
          metricAccumulator.headDim ??
          qNormRec?.shape?.[0] ??
          (qOut % 128 === 0 && kOut % 128 === 0 && kOut < qOut ? 128 : qOut % 64 === 0 ? 64 : 128)
        metricAccumulator.headDim = metricAccumulator.headDim ?? inferredHeadDim
        metricAccumulator.numHeads = Math.max(1, Math.round(qOut / inferredHeadDim))
        metricAccumulator.numKvHeads = Math.max(1, Math.round(kOut / inferredHeadDim))
      }
      if (typeof ex.intermediateSize === 'number' && (!metricAccumulator.intermediateSize || ex.intermediateSize > metricAccumulator.intermediateSize)) {
        metricAccumulator.intermediateSize = ex.intermediateSize
      }
      if (typeof ex.routedExperts === 'number' && ex.routedExperts > 0) {
        metricAccumulator.routedExperts = ex.routedExperts
        const expGate = repLayerTensors.find(t => /\.experts\.0\.gate_proj\.weight$/i.test(t.relativeKey) && t.shape?.length)
        if (expGate?.shape?.[0]) metricAccumulator.moeIntermediateSize = expGate.shape[0]
      }
      if (typeof ex.sharedExperts === 'number' && ex.sharedExperts > 0) {
        metricAccumulator.sharedExperts = ex.sharedExperts
        const shGate = repLayerTensors.find(t => /\.shared_experts?\.gate_proj\.weight$/i.test(t.relativeKey) && t.shape?.length)
        if (shGate?.shape?.[0]) metricAccumulator.sharedExpertIntermediateSize = shGate.shape[0]
      }

      const frag = trait.buildSubgraph(traitCtx)
      for (const n of frag.nodes) {
        const cloned = { ...n }
        if (!cloned.parentId) cloned.parentId = vGroupId
        if (!nodeIds.has(cloned.id)) {
          nodes.push(cloned)
          nodeIds.add(cloned.id)
        }
      }
      for (const e of frag.edges) {
        edges.push({ ...e })
      }

      const entryId = frag.entryNodeId ?? frag.nodes[0]?.id
      const exitId = frag.exitNodeId ?? entryId
      if (prevExitNodeId && entryId && prevExitNodeId !== entryId) {
        edges.push({
          id: `v${vIdx}.flow.${prevExitNodeId}_to_${entryId}`,
          source: prevExitNodeId,
          target: entryId,
          kind: 'data',
          minPreset: 1,
        })
      }
      if (exitId) prevExitNodeId = exitId

      // Deduplicate trait explanation beats across slots/variants while honoring per-variant signature differences
      const tBeats = trait.buildExplanationBeats(traitCtx)
      for (const beat of tBeats) {
        const sigKey = `${trait.id}:${beat.title}`
        if (!seenTraitBeatKeys.has(sigKey)) {
          seenTraitBeatKeys.add(sigKey)
          variantBeats.push(beat)
        }
      }
    }

    // Claim any rotary_emb or norm scale tensors left inside layers of this variant
    for (const lIdx of grp.layerIndices) {
      const lt = topology.layerTensorsByIndex[lIdx] ?? []
      for (const rec of lt) {
        if (/(?:rotary_emb|norm|scale)/i.test(rec.relativeKey)) {
          claimedTensorSet.add(rec.key)
        }
      }
    }
  })

  // Claim any trailing global rotary_emb/scale tensors on stem
  for (const rec of globalPool) {
    if (/(?:rotary_emb|scale)/i.test(rec.key)) {
      claimedTensorSet.add(rec.key)
    }
  }

  // 4. Compute Model Metrics (handling full shapes, partial shard probe, and keys-only fallback cleanly)
  const metrics = computeModelMetrics(manifest, topology, layerGroups, metricAccumulator, curatedRecord)

  // Assemble initial ModelGraphIR and apply post-compile curated patches (e.g. attachTrait head.mtp)
  let graph: ModelGraphIR = {
    modelId,
    displayName,
    familyId: family.id,
    subFamilyId: subFamily?.id ?? `${family.id}.generic`,
    curationLevel,
    manifestSource: manifest.source,
    metrics,
    variants: compiledVariants,
    layerMap: topology.variantMap,
    nodes,
    edges,
    claimedTensors: [],
    unmappedTensors: [],
    tensorCoveragePct: 0,
    warnings,
  }

  if (curatedRecord?.graphPatches && curatedRecord.graphPatches.length > 0) {
    graph = applyGraphPatches(graph, curatedRecord.graphPatches, {
      manifest,
      topology,
      claimedTensorSet,
    })
  }

  // Finalize tensor coverage accounting
  const claimedTensors = topology.allTensors
    .filter(t => claimedTensorSet.has(t.key))
    .map(t => t.key)
  const unmappedTensors = topology.allTensors
    .filter(t => !claimedTensorSet.has(t.key))
    .map(t => t.key)
  const totalCount = topology.allTensors.length
  const tensorCoveragePct = totalCount === 0 ? 100 : Math.round((claimedTensors.length / totalCount) * 1000) / 10

  graph = {
    ...graph,
    claimedTensors,
    unmappedTensors,
    tensorCoveragePct,
  }

  const graphVal = validateModelGraphIR(graph)
  if (!graphVal.ok) {
    throw new Error(`ModelCompiler emitted invalid ModelGraphIR for '${modelId}': ${graphVal.errors.join('; ')}`)
  }

  // 5. Build linked StoryboardIR and apply curated ExplanationPatchOp[]
  const macroBeats = family.buildMacroBeats({
    modelId,
    manifest,
    topology,
    variantCount: layerGroups.length,
  })
  const rawBeats: ExplanationBeat[] = [
    ...macroBeats,
    ...variantBeats,
    {
      id: 'macro.output',
      title: 'Output Projection & Verification Summary',
      subtitle: `${claimedTensors.length}/${totalCount} tensors mapped (${tensorCoveragePct}%)`,
      preset: 1,
      focusNodeIds: ['head', 'output'],
      narration: `Final normalized hidden states project to ${metrics.vocabSize ? `${metrics.vocabSize.toLocaleString()} output logits` : 'target outputs'}. ${claimedTensors.length} of ${totalCount} SafeTensors keys (${tensorCoveragePct}%) are structurally mapped.`,
      contrastTag: `${tensorCoveragePct}% Verified`,
      importance: 2,
    },
  ]

  let storyboard: StoryboardIR = {
    modelId,
    totalEstimatedSeconds: Math.max(12, rawBeats.length * 6),
    beats: rawBeats,
  }

  if (curatedRecord?.explanationPatches && curatedRecord.explanationPatches.length > 0) {
    storyboard = applyExplanationPatches(storyboard, curatedRecord.explanationPatches)
  }

  const sbVal = validateStoryboardIR(storyboard)
  if (!sbVal.ok) {
    throw new Error(`ModelCompiler emitted invalid StoryboardIR for '${modelId}': ${sbVal.errors.join('; ')}`)
  }

  return { graph, storyboard }
}

function computeModelMetrics(
  manifest: SafeTensorsManifest,
  topology: TensorTopology,
  layerGroups: TensorTopology['layerGroups'],
  acc: {
    dModel?: number
    numHeads?: number
    numKvHeads?: number
    headDim?: number
    intermediateSize?: number
    vocabSize?: number
    routedExperts?: number
    sharedExperts?: number
    moeIntermediateSize?: number
    sharedExpertIntermediateSize?: number
    isQuantizedFp8: boolean
  },
  curatedRecord?: CuratedModelRecord
): ComputedModelMetrics {
  const scaleSet = new Set(topology.quantizedScaleKeys)
  const tensorsWithShapes = topology.allTensors.filter(
    t => !scaleSet.has(t.key) && typeof t.numel === 'number' && Number.isFinite(t.numel) && t.numel > 0
  )

  let totalParams: number | null = null
  let activeParams: number | null = null

  if (tensorsWithShapes.length > 0) {
    // Global known params + per-variant extrapolated/exact layer params
    const globalKnown = topology.globalTensors
      .filter(t => !scaleSet.has(t.key) && typeof t.numel === 'number')
      .reduce((s, t) => s + (t.numel ?? 0), 0)

    let layersTotal = 0
    let layersActive = 0
    const routedN = acc.routedExperts ?? 0
    const topK = routedN > 0 ? estimateTopK(routedN, curatedRecord) : 0

    for (const grp of layerGroups) {
      let repParamSum = 0
      let repActiveSum = 0
      let foundShapedLayer = false

      for (const lIdx of grp.layerIndices) {
        const recs = (topology.layerTensorsByIndex[lIdx] ?? []).filter(r => !scaleSet.has(r.key))
        const shaped = recs.filter(r => typeof r.numel === 'number' && r.numel > 0)
        if (shaped.length === recs.length && recs.length > 0) {
          const sum = shaped.reduce((s, r) => s + (r.numel ?? 0), 0)
          const nonExpertSum = shaped
            .filter(r => !/\.experts\.\d+\./.test(r.relativeKey))
            .reduce((s, r) => s + (r.numel ?? 0), 0)
          const expertSum = sum - nonExpertSum
          const activeExpertShare = routedN > 0 && expertSum > 0 ? Math.round(expertSum * (topK / routedN)) : expertSum

          repParamSum = sum
          repActiveSum = nonExpertSum + activeExpertShare
          foundShapedLayer = true
          layersTotal += sum
          layersActive += nonExpertSum + activeExpertShare
        } else if (foundShapedLayer) {
          layersTotal += repParamSum
          layersActive += repActiveSum
        }
      }
      // Second pass if representative shaped layer appeared after unshaped layers in same cluster
      if (!foundShapedLayer) {
        const firstShapedIdx = grp.layerIndices.find(lIdx =>
          (topology.layerTensorsByIndex[lIdx] ?? []).some(r => !scaleSet.has(r.key) && typeof r.numel === 'number' && r.numel > 0)
        )
        if (firstShapedIdx !== undefined) {
          const recs = (topology.layerTensorsByIndex[firstShapedIdx] ?? []).filter(r => !scaleSet.has(r.key) && typeof r.numel === 'number')
          const sum = recs.reduce((s, r) => s + (r.numel ?? 0), 0)
          const nonExpert = recs.filter(r => !/\.experts\.\d+\./.test(r.relativeKey)).reduce((s, r) => s + (r.numel ?? 0), 0)
          const active = nonExpert + (routedN > 0 ? Math.round((sum - nonExpert) * (topK / routedN)) : sum - nonExpert)
          layersTotal += sum * grp.layerIndices.length
          layersActive += active * grp.layerIndices.length
        }
      }
    }

    const computed = globalKnown + layersTotal
    if (computed > 0) {
      totalParams = computed
      activeParams = globalKnown + layersActive
    }
  } else if (typeof manifest.totalSizeBytes === 'number' && Number.isFinite(manifest.totalSizeBytes) && manifest.totalSizeBytes > 0) {
    // Keys-only estimation from index.json metadata.total_size
    const bytesPerParam = acc.isQuantizedFp8 ? 1 : 2
    totalParams = Math.round(manifest.totalSizeBytes / bytesPerParam)
    if (acc.routedExperts && acc.routedExperts > 1) {
      const topK = estimateTopK(acc.routedExperts, curatedRecord)
      const activeRatio = Math.min(1, Math.max(0.05, (topK + (acc.sharedExperts ?? 0) + 2) / acc.routedExperts))
      activeParams = Math.round(totalParams * activeRatio)
    } else {
      activeParams = totalParams
    }
  }

  const headDim = acc.headDim ?? (acc.dModel && acc.numHeads ? Math.round(acc.dModel / acc.numHeads) : undefined)
  const gqaGroupRatio =
    acc.numHeads && acc.numKvHeads && acc.numKvHeads > 0
      ? Math.round((acc.numHeads / acc.numKvHeads) * 10) / 10
      : undefined
  const ffnExpansionRatio =
    acc.intermediateSize && acc.dModel && acc.dModel > 0
      ? Math.round((acc.intermediateSize / acc.dModel) * 100) / 100
      : undefined
  const kvCacheBytesPerToken =
    acc.numKvHeads && headDim && topology.layerCount > 0
      ? 2 * topology.layerCount * acc.numKvHeads * headDim * 2
      : undefined

  return {
    totalParams,
    activeParams,
    totalSizeBytes: manifest.totalSizeBytes ?? null,
    dModel: acc.dModel ?? null,
    numLayers: topology.layerCount,
    numHeads: acc.numHeads ?? null,
    numKvHeads: acc.numKvHeads ?? null,
    headDim: headDim ?? null,
    intermediateSize: acc.intermediateSize ?? null,
    vocabSize: acc.vocabSize ?? null,
    ffnExpansionRatio: ffnExpansionRatio ?? null,
    gqaGroupRatio: gqaGroupRatio ?? null,
    kvCacheBytesPerToken: kvCacheBytesPerToken ?? null,
    routedExperts: acc.routedExperts ?? null,
    sharedExperts: acc.sharedExperts ?? null,
    isQuantizedFp8: acc.isQuantizedFp8,
    extra:
      acc.moeIntermediateSize || acc.sharedExpertIntermediateSize
        ? {
            ...(acc.moeIntermediateSize ? { moeIntermediateSize: acc.moeIntermediateSize } : {}),
            ...(acc.sharedExpertIntermediateSize ? { sharedExpertIntermediateSize: acc.sharedExpertIntermediateSize } : {}),
          }
        : undefined,
  }
}
