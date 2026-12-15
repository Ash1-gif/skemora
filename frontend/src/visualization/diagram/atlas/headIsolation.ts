import type { DetailPreset } from '../../../engine/semantic/types'
import { MASK, type AtlasBlock, type AtlasConduit, type AtlasHeadScope, type AtlasLayout, type FlowPair } from './core'

export interface HeadIsolationState {
  active: boolean
  scopePrefix: string | null
  selectedHead: number | null
  kvGroupFilter: number | null
  activeGroup: number | null
  ownerHead: number | null
}

const ATTENTION_STAGE_IDS = new Set([
  'attention',
  'qkv_proj',
  'qk_norm',
  'rope',
  'attn_scores_softmax',
  'attn_context',
  'o_proj',
  'mla_latent_proj',
  'mla_up_proj',
  'cross_attention',
  'enc_attention',
  'vision_attention',
  'vision_qkv_proj',
  'vision_qk_norm',
  'vision_rope_2d',
  'vision_attn_scores_softmax',
  'vision_attn_context',
  'vision_o_proj',
])

export function isAttentionStageId(stageId: string | null | undefined): boolean {
  if (!stageId) return false
  if (ATTENTION_STAGE_IDS.has(stageId)) return true
  return /(?:attn|attention|qkv|qk_norm|rope|mla_)/i.test(stageId)
}

export function resolveActiveHeadScope(
  atlas: AtlasLayout,
  stageId: string | null | undefined,
  selectedNodeId: string | null | undefined,
  preset: DetailPreset,
  explicitPrefix?: string | null,
): AtlasHeadScope | null {
  if (preset < 3 || !atlas.headScopes) return null
  const scopes = Object.values(atlas.headScopes)
  if (scopes.length === 0) return null

  const inspectingAttn =
    isAttentionStageId(stageId) ||
    Boolean(selectedNodeId && /(?:attn|attention|qkv|qk_norm|rope|softmax|scores|q_proj|k_proj|v_proj)/i.test(selectedNodeId))
  if (!inspectingAttn) return null

  let stageScope: AtlasHeadScope | null = null
  if (stageId) {
    const flow = atlas.flows.get(stageId)
    if (flow) {
      for (const id of flow.focus) {
        const blk = atlas.blockById.get(id)
        if (blk?.headPrefix && atlas.headScopes[blk.headPrefix]) {
          stageScope = atlas.headScopes[blk.headPrefix]
          break
        }
      }
    }
    if (!stageScope) {
      const wantVision = stageId.startsWith('vision_')
      stageScope = scopes.find(s => (wantVision ? s.stream === 'vision' : s.stream === 'text')) ?? null
    }
  } else if (selectedNodeId) {
    const wantVision = selectedNodeId.startsWith('vision_')
    stageScope = scopes.find(s => (wantVision ? s.stream === 'vision' : s.stream === 'text')) ?? null
  }

  if (explicitPrefix && atlas.headScopes[explicitPrefix]) {
    const pinnedScope = atlas.headScopes[explicitPrefix]
    if (!stageScope || pinnedScope.stream === stageScope.stream) {
      return pinnedScope
    }
  }

  return stageScope ?? scopes[0] ?? null
}

export function computeHeadWindowStart(
  selectedHead: number | null,
  kvGroupFilter: number | null,
  scope: Pick<AtlasHeadScope, 'totalHeads' | 'kvHeads' | 'groupSize' | 'headsShown'>,
): number {
  const hs = Math.max(1, scope.headsShown)
  if (scope.totalHeads <= hs) return 0
  if (selectedHead == null && kvGroupFilter == null) return 0

  const targetHead =
    selectedHead != null
      ? Math.max(0, Math.min(scope.totalHeads - 1, Math.floor(selectedHead)))
      : Math.max(0, Math.min(scope.totalHeads - 1, Math.floor((kvGroupFilter ?? 0) * scope.groupSize)))

  // Default 0..hs-1 slice already includes targetHead — keep zero-rebuild fast path.
  if (targetHead < hs) return 0

  const gs = Math.max(1, scope.groupSize)
  const groupStart = Math.floor(targetHead / gs) * gs
  const maxStart = Math.max(0, scope.totalHeads - hs)
  if (groupStart + hs > targetHead && groupStart <= maxStart) {
    return groupStart
  }
  return Math.max(0, Math.min(maxStart, targetHead - Math.floor(hs / 2)))
}

export function resolveHeadIsolation(
  atlas: AtlasLayout,
  scope: AtlasHeadScope | null,
  selectedHead: number | null,
  kvGroupFilter: number | null,
): HeadIsolationState {
  if (!scope || (selectedHead == null && kvGroupFilter == null)) {
    return {
      active: false,
      scopePrefix: null,
      selectedHead: null,
      kvGroupFilter: null,
      activeGroup: null,
      ownerHead: null,
    }
  }

  if (selectedHead != null) {
    const safeHead = Math.max(0, Math.min(scope.totalHeads - 1, Math.floor(selectedHead)))
    const activeGroup = scope.kvHeads === scope.totalHeads ? safeHead : Math.floor(safeHead / Math.max(1, scope.groupSize))
    const headBlk = atlas.blocks.find(b => b.headPrefix === scope.prefix && b.headIndex === safeHead)
    const ownerHead = headBlk?.kvOwnerHead ?? safeHead
    return {
      active: true,
      scopePrefix: scope.prefix,
      selectedHead: safeHead,
      kvGroupFilter: kvGroupFilter ?? (scope.kvHeads < scope.totalHeads ? activeGroup : null),
      activeGroup,
      ownerHead,
    }
  }

  const safeGroup = Math.max(0, Math.min(scope.kvHeads - 1, Math.floor(kvGroupFilter!)))
  return {
    active: true,
    scopePrefix: scope.prefix,
    selectedHead: null,
    kvGroupFilter: safeGroup,
    activeGroup: safeGroup,
    ownerHead: null,
  }
}

export function doesBlockMatchIsolation(blk: AtlasBlock, iso: HeadIsolationState): boolean {
  if (!iso.active || !iso.scopePrefix || blk.headPrefix !== iso.scopePrefix || blk.headIndex == null) {
    return true
  }
  if (iso.selectedHead != null) {
    if (blk.headIndex === iso.selectedHead) return true
    return Boolean(blk.isKvTensor && blk.kvGroup === iso.activeGroup && blk.headIndex === iso.ownerHead)
  }
  if (iso.activeGroup != null) {
    return blk.kvGroup === iso.activeGroup
  }
  return true
}

export function doesConduitMatchIsolation(conduit: AtlasConduit, iso: HeadIsolationState): boolean {
  if (!iso.active || !iso.scopePrefix || conduit.headPrefix !== iso.scopePrefix) return true
  if (iso.selectedHead != null) {
    return conduit.headIndex === iso.selectedHead
  }
  if (iso.activeGroup != null) {
    return conduit.kvGroup === iso.activeGroup
  }
  return true
}

export function resolveConcreteKvBlockId(
  blk: AtlasBlock | undefined,
  blockById: Map<string, AtlasBlock>,
): string | undefined {
  if (!blk) return undefined
  if (!blk.ghost || !blk.headPrefix || blk.kvOwnerHead == null) return blk.id
  const suffix = blk.id.endsWith('_k') ? '_k' : blk.id.endsWith('_v') ? '_v' : ''
  if (!suffix) return blk.id
  for (const cand of blockById.values()) {
    if (
      cand.headPrefix === blk.headPrefix &&
      cand.headIndex === blk.kvOwnerHead &&
      cand.isKvTensor &&
      cand.id.endsWith(suffix)
    ) {
      return cand.id
    }
  }
  return blk.id
}

export function filterPairsForIsolation(
  pairs: FlowPair[],
  iso: HeadIsolationState,
  blockById: Map<string, AtlasBlock>,
): FlowPair[] {
  if (!iso.active || !iso.scopePrefix || pairs.length === 0) return pairs

  const hasHeadTargets = pairs.some(p => {
    const d = blockById.get(p.dst)
    return Boolean(d && d.headPrefix === iso.scopePrefix && d.headIndex != null)
  })
  if (!hasHeadTargets) return pairs

  const filtered = pairs.filter(p => {
    const d = blockById.get(p.dst)
    if (!d || d.headPrefix !== iso.scopePrefix || d.headIndex == null) return false
    if (iso.selectedHead != null) {
      // Strictly spotlight operations writing this query head's tensors (+ shared K/V owner if needed).
      if (d.headIndex === iso.selectedHead) return true
      return Boolean(d.isKvTensor && d.kvGroup === iso.activeGroup && d.headIndex === iso.ownerHead)
    }
    return d.kvGroup === iso.activeGroup
  })

  if (filtered.length === 0) return []

  // Ensure the isolated query head leads activePairs (and remap ghost KV operands to concrete K_g/V_g owner).
  const prioritized = [...filtered].sort((a, b) => {
    const da = blockById.get(a.dst)
    const db = blockById.get(b.dst)
    const sa = da?.headIndex === iso.selectedHead && !da?.isKvTensor ? 0 : da?.headIndex === iso.selectedHead ? 1 : 2
    const sb = db?.headIndex === iso.selectedHead && !db?.isKvTensor ? 0 : db?.headIndex === iso.selectedHead ? 1 : 2
    return sa - sb
  })

  return prioritized.map(p => ({
    dst: p.dst,
    a: p.a ? (resolveConcreteKvBlockId(blockById.get(p.a), blockById) ?? p.a) : undefined,
    b: p.b ? (resolveConcreteKvBlockId(blockById.get(p.b), blockById) ?? p.b) : undefined,
  }))
}

export function formatHeadTooltipMeta(
  blk: AtlasBlock,
  scope: AtlasHeadScope | null | undefined,
  isDimmed = false,
): string | null {
  if (blk.headIndex == null) return null
  const total = scope?.totalHeads ?? blk.headIndex + 1
  const parts: string[] = [`Head ${blk.headIndex} of ${total}`]
  if (scope && scope.kvHeads < scope.totalHeads && blk.kvGroup != null) {
    const sharedText =
      blk.kvOwnerHead === blk.headIndex
        ? `owns K_${blk.kvGroup}, V_${blk.kvGroup}`
        : `shares K_${blk.kvGroup}, V_${blk.kvGroup}`
    parts.push(`GQA Group ${blk.kvGroup} (${sharedText})`)
  }
  if (isDimmed) parts.push('dimmed sibling')
  return parts.join(' · ')
}

export function isAttentionCellMasked(mask: number | undefined, maskParam: number | undefined, row: number, col: number): boolean {
  if (mask == null || mask === MASK.none) return false
  if (mask === MASK.causal) return col > row
  if (mask === MASK.sliding) return col > row || row - col >= (maskParam || 1)
  if (mask === MASK.windowed) {
    const w = Math.max(1, maskParam || 1)
    return Math.floor(row / w) !== Math.floor(col / w)
  }
  if (mask === MASK.prefix) {
    const p = maskParam || 0
    return !(row < p && col < p) && col > row
  }
  return false
}

export function formatSoftmaxCellDetail(
  blk: AtlasBlock,
  row: number,
  col: number,
  colLabels: string[],
): string {
  const tok = (i: number) => (blk.stream === 'text' && colLabels[i] != null ? `"${colLabels[i]}"` : `#${i}`)
  const headPrefix = blk.headIndex != null ? `Head ${blk.headIndex} · ` : ''
  const masked = isAttentionCellMasked(blk.mask, blk.maskParam, row, col)
  if (blk.mask != null && blk.cx === blk.cy && blk.tokenAxis === 'y') {
    const isSoftmax = blk.id.endsWith('_softmax') || blk.role === 'agg'
    const stateTag = masked ? ' (masked = 0)' : isSoftmax ? ' (active softmax weight)' : ' (unmasked score)'
    return `${headPrefix}query ${tok(row)} -> key ${tok(col)}${stateTag}`
  }
  if (blk.tokenAxis === 'x') return `${headPrefix}token ${tok(col)}, feature ${row}`
  if (blk.tokenAxis === 'y') return `${headPrefix}token ${tok(row)}, feature ${col}`
  return `${headPrefix}row ${row}, column ${col}`
}
