import * as THREE from 'three'
import type { ArchSpec } from '../../../engine/spec'
import type { ConcreteTopologyNode } from '../../../engine/domains/types'
import { expandComposableNodeSteps } from '../../../engine/domains/componentLibrary'
import type { FlowStage } from '../../../engine/semantic/flowSimulation'
import {
  accentColorForDomain,
  appendDomainFamilyMotifs,
  buildStageTensorAssembly,
  resolveAtlasArchetype,
} from './domainFamilies'
import {
  AtlasBuilder,
  GAP_Y,
  type AtlasBlock,
  type AtlasLayout,
  type AtlasOptions,
  type AtlasRole,
  type AtlasSection,
  type FlowKind,
} from './core'

function roleForNode(opKind: ConcreteTopologyNode['opKind']): AtlasRole {
  switch (opKind) {
    case 'io':
      return 'io'
    case 'embed':
      return 'act'
    case 'conv':
    case 'renderer':
      return 'vision'
    case 'projector':
    case 'moe':
    case 'sampler':
      return 'adapter'
    case 'memory':
    case 'ssm':
    case 'rnn':
      return 'act'
    case 'pool':
    case 'mlp':
      return 'agg'
    default:
      return 'weight'
  }
}

function flowKindForStep(anim: FlowStage['animationKind'], isCascade: boolean): FlowKind {
  if (isCascade) return 'cascade'
  switch (anim) {
    case 'tokens':
    case 'embed':
      return 'lookup'
    case 'softmax':
      return 'attn'
    case 'residual':
      return 'add'
    case 'norm':
    case 'rope':
      return 'map'
    default:
      return 'matmul'
  }
}

function xForColumn(col: ConcreteTopologyNode['column'], hasBranches: boolean): number {
  if (!hasBranches) return 0
  if (col === 'left') return -24
  if (col === 'right') return 24
  return 0
}

export function buildComposableAtlas(spec: ArchSpec, opts: AtlasOptions): AtlasLayout {
  const ir = spec.subfamilyGraph!
  const b = new AtlasBuilder()
  const detailed = opts.preset >= 2
  const hasBranches = ir.nodes.some(n => n.column === 'left' || n.column === 'right')
  const anchors = new Map<string, AtlasBlock>()
  const entryAnchors = new Map<string, AtlasBlock>()
  const exitAnchors = new Map<string, AtlasBlock>()
  const heroIds: string[] = []
  const seqCols = Math.max(4, Math.min(12, opts.tokens.length || 6))
  const spread = opts.depth === 'expanded' ? 3.8 : opts.depth === 'compact' ? 1.2 : 2.4
  const isHourglass = ir.customAtlasLayout === 'hourglass_unet'

  let y = 0
  let i = 0
  let prevSpineBlk: AtlasBlock | null = null

  while (i < ir.nodes.length) {
    const cur = ir.nodes[i]
    const next = ir.nodes[i + 1]
    const pair: ConcreteTopologyNode[] =
      cur.column === 'left' && next && next.column === 'right' ? [cur, next] : [cur]

    let rowLowestY = y
    for (let pIdx = 0; pIdx < pair.length; pIdx++) {
      const node = pair[pIdx]
      const nodeIdx = i + pIdx
      const stageId = `flow_${node.id}`
      const archetype = resolveAtlasArchetype(node, ir)
      const baseXc = xForColumn(node.column, hasBranches)
      const xc =
        hasBranches || !isHourglass
          ? baseXc
          : node.componentKind === 'unet_down'
            ? -8
            : node.componentKind === 'unet_up'
              ? 8
              : 0

      const assembly = buildStageTensorAssembly({
        b,
        archetype,
        node,
        ir,
        spec,
        xc,
        topY: y,
        seqCols,
        prevOut: prevSpineBlk,
        stageId,
        detailed,
        isDeep: opts.preset === 3,
        nodeIdx,
        totalNodes: ir.nodes.length,
      })

      entryAnchors.set(node.id, assembly.entryBlock)
      exitAnchors.set(node.id, assembly.exitBlock)
      anchors.set(node.id, assembly.heroBlock)
      heroIds.push(assembly.heroBlock.id)

      const firstWeightOp = b.blockById.get(assembly.blockIds[0]) ?? assembly.entryBlock
      const motifs = appendDomainFamilyMotifs({
        b,
        family: ir.domainFamily,
        subfamilyId: ir.subfamilyId,
        node,
        mainBlk: assembly.heroBlock,
        opBlk: firstWeightOp,
        stageId,
        xc,
        y,
        nodeIndex: nodeIdx,
        totalNodes: ir.nodes.length,
      })

      const isAttnLike = node.opKind === 'attention' || node.opKind === 'cross_attention'
      const stagePairs = [...assembly.stepBindings, ...assembly.stackPairs, ...motifs.extraPairs]
      const stageFocus = [...assembly.focusIds, ...assembly.stackFocusIds, ...motifs.extraFocusIds]
      const allStageBlockIds = [...assembly.blockIds, ...motifs.extraBlockIds]

      b.flow(
        stageId,
        flowKindForStep(isAttnLike ? 'softmax' : 'swiglu', node.repeatCount > 1 && assembly.stackPairs.length > 0),
        stagePairs.length > 0 ? stagePairs : [{ dst: assembly.heroBlock.id, a: prevSpineBlk?.id ?? assembly.entryBlock.id, b: assembly.exitBlock.id }],
        stageFocus
      )

      // Wire every expanded sub-step flow ID from componentLibrary directly to these multi-matrix sub-blocks
      const prevIds = ir.edges.filter(e => e.to === node.id).map(e => e.from)
      const nextIds = ir.edges.filter(e => e.from === node.id).map(e => e.to)
      const expanded = expandComposableNodeSteps(node, ir, spec, { prevIds, nextIds }, nodeIdx, ir.nodes.length)
      expanded.forEach((step, sIdx) => {
        const subIdx = sIdx % Math.max(1, assembly.subAnchors.length)
        const targetBlk = assembly.subAnchors[subIdx] ?? assembly.heroBlock
        const prevSubBlk = subIdx > 0 ? assembly.subAnchors[subIdx - 1] : (prevSpineBlk ?? assembly.entryBlock)
        const kind = flowKindForStep(step.animationKind, Boolean(step.layerRange && node.repeatCount > 1 && assembly.stackPairs.length > 0))
        if (kind === 'cascade' && assembly.stackPairs.length > 0) {
          b.flow(step.id, 'cascade', assembly.stackPairs, [...assembly.focusIds, ...assembly.stackFocusIds])
        } else {
          b.flow(
            step.id,
            kind,
            [{ dst: targetBlk.id, a: prevSubBlk.id, b: targetBlk.id }],
            [targetBlk.id, assembly.heroBlock.id]
          )
        }
      })

      const secColor =
        roleForNode(node.opKind) === 'vision'
          ? '#6337b3'
          : roleForNode(node.opKind) === 'adapter'
            ? '#a22e66'
            : accentColorForDomain(ir.domainFamily)
      b.section(stageId, node.label, `${node.badge} · ${node.shapeStr}`, allStageBlockIds, secColor)
      rowLowestY = Math.min(rowLowestY, assembly.bottomY)
      prevSpineBlk = assembly.exitBlock
    }

    y = rowLowestY - GAP_Y * 2.2
    i += pair.length
  }

  for (const e of ir.edges) {
    const src = exitAnchors.get(e.from) ?? anchors.get(e.from)
    const dst = entryAnchors.get(e.to) ?? anchors.get(e.to)
    if (!src || !dst) continue
    b.arrow(
      `edge_${e.from}_${e.to}`,
      [src.x, src.y - src.dy / 2 - 0.3],
      [dst.x, dst.y + dst.dy / 2 + 0.3],
      e.dashed ? '#94a3b8' : '#1e293b',
      [`flow_${e.to}`],
      1.1
    )
  }

  // Draw explicit skip bridges (e.g. U-Net long skips) if configured on any node
  for (const node of ir.nodes) {
    if (!node.skipToStageId) continue
    const src = anchors.get(node.id)
    const dst = anchors.get(node.skipToStageId)
    if (!src || !dst) continue
    b.arrow(
      `skip_${node.id}_${node.skipToStageId}`,
      [src.x + src.dx / 2 + 0.6, src.y],
      [dst.x + dst.dx / 2 + 0.6, dst.y],
      '#0f766e',
      [`flow_${node.skipToStageId}`],
      1.2
    )
  }

  // Spread stacked ghost blocks along Z
  for (const blk of b.blocks) {
    blk.z *= spread
  }
  for (const [stage, f] of b.flows) {
    for (const id of f.focus) {
      const blk = b.blockById.get(id)
      if (blk && !blk.stages.includes(stage)) blk.stages.push(stage)
    }
  }

  const bounds = new THREE.Box3()
  for (const blk of b.blocks) {
    bounds.expandByPoint(new THREE.Vector3(blk.x - blk.dx / 2, blk.y - blk.dy / 2, blk.z - blk.dz / 2))
    bounds.expandByPoint(new THREE.Vector3(blk.x + blk.dx / 2, blk.y + blk.dy / 2, blk.z + blk.dz / 2))
  }
  for (const t of b.texts) {
    bounds.expandByPoint(new THREE.Vector3(t.x + t.text.length * t.size * 0.42, t.y, t.z))
  }

  const leftBranchRowRightX = new Map<string, number>()
  for (let r = 0; r < ir.nodes.length; r++) {
    const a = ir.nodes[r]
    const nextN = ir.nodes[r + 1]
    if (a.column === 'left' && nextN && nextN.column === 'right') {
      leftBranchRowRightX.set(`flow_${a.id}`, 34)
    }
  }

  const sections: AtlasSection[] = []
  for (const def of b.sectionDefs) {
    let top = -Infinity
    let bottom = Infinity
    let maxX = -Infinity
    for (const id of def.ids) {
      const blk = b.blockById.get(id)
      if (!blk) continue
      top = Math.max(top, blk.y + blk.dy / 2)
      bottom = Math.min(bottom, blk.y - blk.dy / 2)
      maxX = Math.max(maxX, blk.x + blk.dx / 2)
    }
    if (!Number.isFinite(top) || !Number.isFinite(maxX)) continue
    const cleanTitle = def.title.length > 36 ? `${def.title.slice(0, 34).trim()}..` : def.title
    const overrideMaxX = leftBranchRowRightX.get(def.id)
    sections.push({
      blockIds: def.ids,
      id: def.id,
      title: cleanTitle,
      subtitle: def.subtitle,
      x: Math.max(maxX, overrideMaxX ?? -Infinity) + 8,
      top: overrideMaxX ? top + 2.4 : top,
      bottom: overrideMaxX ? top - 3.6 : bottom,
      z: 0,
      color: def.color,
    })
  }

  const colLabels = opts.tokens.length > 0 ? opts.tokens.map(t => t.text) : Array.from({ length: seqCols }, (_, idx) => `s${idx}`)
  return {
    columnLabels: colLabels,
    columnTokenIds: opts.tokens.length > 0 ? opts.tokens.map(t => t.tokenId) : Array.from({ length: seqCols }, (_, idx) => idx + 1),
    sections,
    blocks: b.blocks,
    blockById: b.blockById,
    flows: b.flows,
    arrows: b.arrows,
    texts: b.texts,
    streams: b.streams,
    bounds,
    heroIds: heroIds.filter(id => b.blockById.has(id)),
  }
}
