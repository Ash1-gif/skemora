/**
 * Deterministic Layer-3 Patch Engine (`src/core/compiler/patch-applier.ts`).
 * Applies typed GraphPatchOp[] and ExplanationPatchOp[] onto Variant/IR/Storyboard cleanly
 * and fails loudly when any patch references an unknown node, slot, trait, or beat.
 */
import type {
  ClaimedTensorRef,
  ExplanationBeat,
  ExplanationPatchOp,
  GraphEdge,
  GraphNode,
  GraphPatchOp,
  LayerBlockVariant,
  ModelGraphIR,
  SafeTensorsManifest,
  StoryboardIR,
  TensorRecord,
  TensorTopology,
} from '../ir'
import { requireTrait } from '../../traits'

export interface PreCompilePatchState {
  variantSlots: Record<string, string>[]
  variantLabels: string[]
}

export function applyPreCompilePatches(
  variantSlots: Record<string, string>[],
  variantLabels: string[],
  patches: GraphPatchOp[] = []
): PreCompilePatchState {
  const nextSlots = variantSlots.map(s => ({ ...s }))
  const nextLabels = [...variantLabels]

  for (const op of patches) {
    if (op.op === 'swapTrait') {
      requireTrait(op.traitId)
      const targetIdxs =
        op.variantId === undefined
          ? nextSlots.map((_, i) => i)
          : [resolveVariantIndex(op.variantId, nextLabels.length)]

      for (const idx of targetIdxs) {
        if (!(op.slotId in nextSlots[idx])) {
          throw new Error(
            `Patch swapTrait failed: slotId '${op.slotId}' does not exist on variant '${idx}'`
          )
        }
        nextSlots[idx][op.slotId] = op.traitId
      }
    } else if (op.op === 'overrideVariantLabels') {
      for (const [key, label] of Object.entries(op.labels)) {
        const idx = resolveVariantIndex(key, nextLabels.length)
        nextLabels[idx] = label
      }
    }
  }

  return { variantSlots: nextSlots, variantLabels: nextLabels }
}

function resolveVariantIndex(variantId: string | number, count: number): number {
  const raw = typeof variantId === 'number' ? variantId : Number(String(variantId).replace(/^v/i, ''))
  if (!Number.isInteger(raw) || raw < 0 || raw >= count) {
    throw new Error(`Patch references nonexistent variant '${String(variantId)}' (variantCount=${count})`)
  }
  return raw
}

export interface GraphPatchContext {
  manifest: SafeTensorsManifest
  topology: TensorTopology
  claimedTensorSet: Set<string>
}

export function applyGraphPatches(
  ir: ModelGraphIR,
  patches: GraphPatchOp[] = [],
  ctx?: GraphPatchContext
): ModelGraphIR {
  const nodes: GraphNode[] = ir.nodes.map(n => ({
    ...n,
    badges: n.badges ? [...n.badges] : undefined,
    metadata: n.metadata ? { ...n.metadata } : undefined,
    claimedTensors: n.claimedTensors ? [...n.claimedTensors] : undefined,
  }))
  const edges: GraphEdge[] = ir.edges.map(e => ({ ...e }))
  const variants: LayerBlockVariant[] = ir.variants.map(v => ({ ...v }))

  const findNodeIdx = (id: string) => nodes.findIndex(n => n.id === id)
  const requireNode = (id: string, opName: string): GraphNode => {
    const idx = findNodeIdx(id)
    if (idx === -1) {
      throw new Error(`Patch ${opName} failed: target node '${id}' does not exist in ModelGraphIR`)
    }
    return nodes[idx]
  }

  patches.forEach((op, patchIdx) => {
    if (op.op === 'swapTrait' || op.op === 'overrideVariantLabels') {
      return
    }

    if (op.op === 'attachTrait') {
      const target = requireNode(op.targetNodeId, 'attachTrait')
      const trait = requireTrait(op.traitId)
      const pool: TensorRecord[] = ctx
        ? [...ctx.topology.globalTensors, ...(ctx.topology.layerTensorsByIndex[0] ?? [])]
        : []
      const matched = trait.claimTensors(pool)
      if (ctx) {
        for (const rec of Object.values(matched)) {
          ctx.claimedTensorSet.add(rec.key)
        }
        // Claim across all layers if the attached trait also matches repeating layer tensors
        for (const recs of Object.values(ctx.topology.layerTensorsByIndex)) {
          const layerMatched = trait.claimTensors(recs)
          for (const rec of Object.values(layerMatched)) {
            ctx.claimedTensorSet.add(rec.key)
          }
        }
      }

      const prefix = `patch.${patchIdx}.`
      const fragment = trait.buildSubgraph({
        slotId: op.traitId.replace(/\./g, '_'),
        prefix,
        matchedTensors: matched,
        allLayerTensors: ctx ? ctx.topology.layerTensorsByIndex[0] ?? [] : [],
        manifest: ctx?.manifest ?? { source: 'index_json', weightMap: {} },
        topology: ctx?.topology ?? {
          globalTensors: [],
          layerGroups: [],
          layerCount: 0,
          variantMap: [],
          layerPrefixes: [],
          layerTensorsByIndex: {},
          allTensors: [],
          quantizedScaleKeys: [],
        },
        slotOptions: op.options,
      })

      const entryId = fragment.entryNodeId ?? fragment.nodes[0]?.id
      const exitId = fragment.exitNodeId ?? entryId
      for (const n of fragment.nodes) {
        if (!n.parentId) {
          if (op.placement === 'inside') {
            n.parentId = target.id
          } else if (target.parentId) {
            n.parentId = target.parentId
          }
          if (op.badge) {
            n.badges = [...(n.badges ?? []), op.badge]
          }
          if (n.claimedTensors && n.claimedTensors.length === 0 && Object.keys(matched).length > 0) {
            n.claimedTensors = toUniqueRefs(Object.values(matched))
          }
        }
        if (findNodeIdx(n.id) !== -1) {
          throw new Error(`Patch attachTrait failed: node id collision '${n.id}'`)
        }
        nodes.push(n)
      }
      for (const e of fragment.edges) {
        edges.push(e)
      }

      if (entryId && exitId) {
        if (op.placement === 'before') {
          edges.push({
            id: `${prefix}edge_before`,
            source: exitId,
            target: target.id,
            kind: 'data',
            minPreset: fragment.nodes[0]?.minPreset ?? 1,
          })
        } else if (op.placement === 'after') {
          edges.push({
            id: `${prefix}edge_after`,
            source: target.id,
            target: entryId,
            kind: 'data',
            minPreset: fragment.nodes[0]?.minPreset ?? 1,
          })
        } else if (op.placement === 'branch') {
          edges.push({
            id: `${prefix}edge_branch`,
            source: target.id,
            target: entryId,
            kind: 'control',
            minPreset: fragment.nodes[0]?.minPreset ?? 1,
          })
        }
      }
      return
    }

    if (op.op === 'addNode') {
      if (findNodeIdx(op.node.id) !== -1) {
        throw new Error(`Patch addNode failed: duplicate node id '${op.node.id}'`)
      }
      if (op.node.parentId) {
        requireNode(op.node.parentId, 'addNode.parentId')
      }
      nodes.push({ ...op.node })
      return
    }

    if (op.op === 'removeNode') {
      requireNode(op.nodeId, 'removeNode')
      const toRemove = new Set<string>([op.nodeId])
      let added = true
      while (added) {
        added = false
        for (const n of nodes) {
          if (n.parentId && toRemove.has(n.parentId) && !toRemove.has(n.id)) {
            toRemove.add(n.id)
            added = true
          }
        }
      }
      for (let i = nodes.length - 1; i >= 0; i--) {
        if (toRemove.has(nodes[i].id)) nodes.splice(i, 1)
      }
      for (let i = edges.length - 1; i >= 0; i--) {
        if (toRemove.has(edges[i].source) || toRemove.has(edges[i].target)) {
          edges.splice(i, 1)
        }
      }
      return
    }

    if (op.op === 'addEdge') {
      if (edges.some(e => e.id === op.edge.id)) {
        throw new Error(`Patch addEdge failed: duplicate edge id '${op.edge.id}'`)
      }
      requireNode(op.edge.source, 'addEdge.source')
      requireNode(op.edge.target, 'addEdge.target')
      edges.push({ ...op.edge })
      return
    }

    if (op.op === 'removeEdge') {
      const idx = edges.findIndex(e => e.id === op.edgeId)
      if (idx === -1) {
        throw new Error(`Patch removeEdge failed: edge '${op.edgeId}' does not exist`)
      }
      edges.splice(idx, 1)
      return
    }

    if (op.op === 'annotateNode') {
      const target = requireNode(op.targetNodeId, 'annotateNode')
      if (op.badge) {
        target.badges = [...(target.badges ?? []), op.badge]
      }
      if (op.tooltip) {
        target.metadata = { ...(target.metadata ?? {}), tooltip: op.tooltip }
      }
      if (op.formulaLatex) {
        target.formulaLatex = op.formulaLatex
      }
      if (op.sublabel) {
        target.sublabel = op.sublabel
      }
    }
  })

  return {
    ...ir,
    variants,
    nodes,
    edges,
  }
}

export function applyExplanationPatches(
  storyboard: StoryboardIR,
  patches: ExplanationPatchOp[] = []
): StoryboardIR {
  let beats: ExplanationBeat[] = storyboard.beats.map(b => ({
    ...b,
    focusNodeIds: [...b.focusNodeIds],
    expandNodeIds: b.expandNodeIds ? [...b.expandNodeIds] : undefined,
    traceEdges: b.traceEdges ? b.traceEdges.map(t => ({ ...t })) : undefined,
  }))
  let maxBeatsLimit: number | undefined

  const findBeatIndex = (id: string) => beats.findIndex(b => b.id === id)

  for (const op of patches) {
    if (op.op === 'replaceBeat') {
      const idx = findBeatIndex(op.beatId)
      if (idx === -1) {
        throw new Error(`Patch replaceBeat failed: beat '${op.beatId}' does not exist`)
      }
      beats[idx] = { ...beats[idx], ...op.patch, id: beats[idx].id }
    } else if (op.op === 'injectBeatAfter') {
      const idx = findBeatIndex(op.anchorBeatId)
      if (idx === -1) {
        throw new Error(`Patch injectBeatAfter failed: anchor beat '${op.anchorBeatId}' does not exist`)
      }
      beats.splice(idx + 1, 0, { ...op.beat })
    } else if (op.op === 'injectBeatBefore') {
      const idx = findBeatIndex(op.anchorBeatId)
      if (idx === -1) {
        throw new Error(`Patch injectBeatBefore failed: anchor beat '${op.anchorBeatId}' does not exist`)
      }
      beats.splice(idx, 0, { ...op.beat })
    } else if (op.op === 'removeBeat') {
      const idx = findBeatIndex(op.beatId)
      if (idx === -1) {
        throw new Error(`Patch removeBeat failed: beat '${op.beatId}' does not exist`)
      }
      beats.splice(idx, 1)
    } else if (op.op === 'setPacing') {
      maxBeatsLimit = op.maxBeats
    }
  }

  if (typeof maxBeatsLimit === 'number' && maxBeatsLimit > 0 && beats.length > maxBeatsLimit) {
    // Keep highest-importance beats while preserving relative chronological order
    const ranked = beats.map((b, idx) => ({ b, idx }))
    ranked.sort((a, b) => (b.b.importance - a.b.importance) || (a.idx - b.idx))
    const keepIndices = new Set(ranked.slice(0, maxBeatsLimit).map(r => r.idx))
    beats = beats.filter((_, i) => keepIndices.has(i))
  }

  return {
    ...storyboard,
    beats,
    totalEstimatedSeconds: Math.max(12, beats.length * 6),
  }
}

function toUniqueRefs(recs: TensorRecord[]): ClaimedTensorRef[] {
  const seen = new Set<string>()
  const out: ClaimedTensorRef[] = []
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
  }
  return out
}
