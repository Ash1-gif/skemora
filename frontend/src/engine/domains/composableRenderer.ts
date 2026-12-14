import type { ArchSpec, ParamSource, StructuralModuleNode } from '../spec'
import type { TensorInfo, TensorRef } from '../../graph/types'
import type {
  DataflowEdge,
  DetailPreset,
  DiagramLayout,
  LayoutedNode,
  MagnifiedInset,
  SemanticNode,
  WorkspaceState,
} from '../semantic/types'
import type { ConcreteTopologyNode, Custom2DInnerBlock, PreviewMatrixKind, SubfamilyEngineIR } from './types'
import type { FlowAttentionMatrix, FlowStage, FlowStageRole } from '../semantic/flowSimulation'
import type { WalkthroughStep } from '../semantic/walkthroughSteps'
import { expandComposableNodeSteps, inferComponentKind } from './componentLibrary'

function toTensorRef(t: TensorInfo): TensorRef {
  return {
    name: t.name,
    shape: t.shape,
    dtype: t.dtype,
    numel: t.numel,
    bytes: t.bytes,
    shard: t.shard,
  }
}

function fmtShortParams(n: number | null): string | null {
  if (!n || n <= 0) return null
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`
  return String(n)
}

function makeLayoutedNode(
  node: SemanticNode,
  cx: number,
  y: number,
  w: number,
  h: number,
  isExpanded = false,
  children?: LayoutedNode[]
): LayoutedNode {
  const { children: _c, ...rest } = node
  return {
    ...rest,
    x: cx - w / 2,
    y,
    width: w,
    height: h,
    isExpanded,
    children,
    cx,
    topY: y,
    bottomY: y + h,
    leftX: cx - w / 2,
    rightX: cx + w / 2,
  }
}

function mapOpKindToSemanticKind(opKind: ConcreteTopologyNode['opKind']): SemanticNode['kind'] {
  switch (opKind) {
    case 'attention':
      return 'attention'
    case 'cross_attention':
      return 'cross_attention'
    case 'moe':
      return 'moe'
    case 'projector':
      return 'projector'
    default:
      return 'structural_component'
  }
}

const SHORT_OP_BADGE: Record<string, string> = {
  CROSS_ATTENTION: 'X-ATTN',
  ATTENTION: 'ATTN',
  TIMESTEP_SCHEDULE: 'TIME',
  RENDERER: 'RENDER',
  SAMPLER: 'SAMPLE',
  PROJECTOR: 'PROJ',
  CONDITION: 'COND',
  SPATIAL: '3D',
  FIELD: 'FIELD',
  GRAPH: 'GRAPH',
  EMBEDDING: 'EMBED',
  LINEAR_RNN: 'RNN',
  SSM_SCAN: 'SSM',
  VOCODER: 'AUDIO',
  POLICY: 'ACTION',
  DYNAMICS: 'WORLD',
}

function compactOpBadge(opKind: string): string {
  const up = opKind.toUpperCase()
  return SHORT_OP_BADGE[up] || (up.length > 8 ? up.slice(0, 7) : up)
}

function buildModuleChildNodes(
  node: ConcreteTopologyNode,
  matchedTensors: TensorInfo[]
): SemanticNode[] {
  const badge = compactOpBadge(node.opKind)
  const children: SemanticNode[] = node.subModules.map((subName, idx) => {
    const matched = matchedTensors[idx]
    const subId = `${node.id}__mod_${idx}`
    const tRefs = matched ? [toTensorRef(matched)] : undefined
    return {
      id: subId,
      kind: 'structural_module',
      label: subName,
      sublabel: matched?.shape ? `[${matched.shape.join(' x ')}]` : idx === 0 ? node.shapeStr : undefined,
      badge,
      shape_str: matched?.shape ? `[${matched.shape.join(' x ')}]` : node.shapeStr,
      dtype: matched?.dtype ?? null,
      params: matched?.numel ?? null,
      verified_params: matched?.numel ?? null,
      param_source: (matched?.numel ? 'safetensors' : 'unknown') as ParamSource,
      tensors: tRefs,
      is_expandable: false,
      default_detail_level: 2,
      description: node.summary,
      details: {
        formula: node.formula,
        opKind: node.opKind,
      },
    }
  })

  if (matchedTensors.length > node.subModules.length) {
    for (const extra of matchedTensors.slice(node.subModules.length, node.subModules.length + 5)) {
      const leaf = extra.name.split('.').pop() || extra.name
      children.push({
        id: `${node.id}__tensor_${leaf.replace(/[^A-Za-z0-9_]/g, '_')}`,
        kind: 'structural_module',
        label: leaf,
        sublabel: extra.dtype ?? undefined,
        shape_str: extra.shape ? `[${extra.shape.join(' x ')}]` : null,
        dtype: extra.dtype,
        params: extra.numel,
        verified_params: extra.numel,
        param_source: extra.numel ? 'safetensors' : 'unknown',
        tensors: [toTensorRef(extra)],
        is_expandable: false,
        default_detail_level: 3,
      })
    }
  }

  return children
}

export function buildComposableSemanticTree(spec: ArchSpec, tensors: TensorInfo[] = []): SemanticNode {
  const ir = spec.subfamilyGraph!
  const children: SemanticNode[] = ir.nodes.map((node, idx) => {
    const matched = node.tensorPatterns.length
      ? tensors.filter(t => node.tensorPatterns.some(pat => new RegExp(pat, 'i').test(t.name)))
      : []

    let verifiedParams: number | null = node.verifiedParams
    if (verifiedParams == null && matched.length > 0) {
      let total = 0
      let ok = false
      for (const t of matched) {
        if (t.category !== 'quant_scale' && t.numel != null && t.is_verified_shape !== false) {
          total += t.numel
          ok = true
        }
      }
      if (ok) verifiedParams = total
    }

    const pText = fmtShortParams(verifiedParams)
    const subParts = [
      node.repeatCount > 1 ? `${node.repeatCount}x blocks` : null,
      node.shapeStr,
      pText ? `${pText} verified` : null,
    ].filter(Boolean)

    const childNodes = buildModuleChildNodes(node, matched)
    const semKind = node.repeatCount > 1 ? 'structural_repeat' : mapOpKindToSemanticKind(node.opKind)
    const compKind = inferComponentKind(node, ir)

    return {
      id: node.id,
      kind: semKind,
      label: node.label,
      sublabel: subParts.join(' · '),
      badge: node.badge,
      shape_str: node.shapeStr,
      params: verifiedParams ?? node.params,
      verified_params: verifiedParams,
      param_source: verifiedParams != null ? 'safetensors' : node.paramSource,
      tensors: matched.slice(0, 12).map(toTensorRef),
      children: childNodes,
      is_expandable: childNodes.length > 0,
      default_detail_level: idx === 0 || idx === ir.nodes.length - 1 ? 1 : 2,
      description: `${node.summary} Formula: ${node.formula}`,
      evidence: matched.length > 0 ? `${matched.length} verified SafeTensors matched` : 'Derived from family/subfamily config schema',
      details: {
        domainFamily: ir.domainFamily,
        subfamilyId: ir.subfamilyId,
        componentKind: compKind,
        opKind: node.opKind,
        column: node.column,
        repeatCount: node.repeatCount,
        formula: node.formula,
        previewKind: node.previewKind,
        innerBlocks: node.innerBlocks,
        leftPill: node.leftPill,
        callout: node.callout,
      },
    }
  })

  return {
    id: 'model_root',
    kind: 'model',
    label: spec.name,
    badge: ir.subfamilyTitle,
    is_causal: false,
    is_expandable: true,
    default_detail_level: 1,
    children,
    details: {
      domainFamily: ir.domainFamily,
      domainLabel: ir.domainLabel,
      subfamilyId: ir.subfamilyId,
      subfamilyTitle: ir.subfamilyTitle,
      total_params: spec.total_params,
      verified_params: spec.verified_params,
      composableEdges: ir.edges,
    },
  }
}

function findNodeRecursive(root: SemanticNode, targetId: string): SemanticNode | null {
  if (root.id === targetId) return root
  for (const ch of root.children ?? []) {
    const found = findNodeRecursive(ch, targetId)
    if (found) return found
  }
  return null
}

function computeComposableFocusLayout(
  focusNode: SemanticNode,
  spec: ArchSpec
): DiagramLayout {
  const allNodes = new Map<string, LayoutedNode>()
  const cx = 450
  const children = focusNode.children ?? []
  const layoutedChildren: LayoutedNode[] = []
  let y = 148

  for (const ch of children) {
    const ln = makeLayoutedNode(ch, cx, y, 520, 56, false)
    layoutedChildren.push(ln)
    allNodes.set(ln.id, ln)
    y += 56 + 26
  }

  const rootH = Math.max(120, y - 110)
  const rootL = makeLayoutedNode(focusNode, cx, 110, 620, rootH, true, layoutedChildren)
  allNodes.set(rootL.id, rootL)

  const internalEdges: DataflowEdge[] = []
  for (let i = 1; i < layoutedChildren.length; i++) {
    const prev = layoutedChildren[i - 1]
    const cur = layoutedChildren[i]
    internalEdges.push({
      fromId: prev.id,
      toId: cur.id,
      fromX: prev.cx,
      fromY: prev.bottomY,
      toX: cur.cx,
      toY: cur.topY - 2,
    })
  }

  return {
    width: 920,
    height: Math.max(580, y + 90),
    viewBox: `0 0 920 ${Math.max(580, y + 90)}`,
    modality: spec.modality,
    rootNodes: [rootL],
    allNodes,
    residualRails: [],
    internalEdges,
    callouts: [],
  }
}

function sidePillForComposable(node: SemanticNode): { label: string; sublabel?: string; cls: string } | null {
  const customPill = node.details?.leftPill as { label: string; sublabel?: string } | undefined
  if (customPill?.label) {
    return { label: customPill.label, sublabel: customPill.sublabel, cls: 'projectorbox' }
  }
  const ck = String(node.details?.componentKind || '')
  const ok = String(node.details?.opKind || '')
  if (ck === 'dit_block') return { label: 'Flow t + AdaLN', sublabel: 'RoPE / Shift-Scale', cls: 'projectorbox' }
  if (ck === 'attention_block' && ok === 'attention') {
    const lbl = node.label.toLowerCase()
    if (lbl.includes('rope') || lbl.includes('causal') || lbl.includes('llm') || lbl.includes('transformer') || lbl.includes('conformer')) {
      return { label: lbl.includes('m-rope') || lbl.includes('3d') ? '3D M-RoPE' : 'RoPE / Norm', cls: 'pill-rope' }
    }
    return { label: 'QK-Norm + Pos', cls: 'pill-rope' }
  }
  if (ck === 'cross_attention') return { label: 'Condition K, V', cls: 'pill-adapter' }
  if (ck === 'unet_down' || ck === 'unet_up') return { label: 'Timestep + Cond', cls: 'projectorbox' }
  if (ck === 'ssm_scan' || ck === 'linear_rnn') return { label: 'Delta_t / State', cls: 'pill-act' }
  if (ck === 'rvq_codebook') return { label: 'Books 1..Q', cls: 'pill-adapter' }
  if (ck === 'graph_mp') return { label: 'Edge Adj A', cls: 'pill-adapter' }
  if (ck === 'scientific_field') return { label: 'Symmetry / BC', cls: 'pill-adapter' }
  if (ck === 'world_dynamics') return { label: 'Action a_t', cls: 'fusionbox' }
  if (ck === 'action_policy') return { label: 'Obs + Proprio', cls: 'fusionbox' }
  if (ck === 'spatial_3d') return { label: 'XYZ / Camera', cls: 'pill-adapter' }
  if (ck === 'tabular_tree') return { label: 'Split Thresh', cls: 'pill-norm' }
  return null
}

function hasResidualSkip(node: SemanticNode): boolean {
  const ck = String(node.details?.componentKind || '')
  const ok = String(node.details?.opKind || '')
  const rc = typeof node.details?.repeatCount === 'number' ? node.details.repeatCount : 1
  if (rc > 1) return true
  return (
    ck === 'attention_block' ||
    ck === 'cross_attention' ||
    ck === 'dit_block' ||
    ck === 'moe_router' ||
    ck === 'ssm_scan' ||
    ck === 'linear_rnn' ||
    ck === 'graph_mp' ||
    ck === 'world_dynamics' ||
    ok === 'attention' ||
    ok === 'cross_attention' ||
    ok === 'moe'
  )
}

function wrapLines(text: string, maxChars = 28): string[] {
  const words = text.trim().split(/\s+/)
  const lines: string[] = []
  let cur = ''
  for (const w of words) {
    if (!cur) {
      cur = w
    } else if (cur.length + 1 + w.length <= maxChars) {
      cur += ' ' + w
    } else {
      lines.push(cur.replace(/[,:;\s]+$/, ''))
      cur = w
    }
    if (lines.length >= 2) break
  }
  if (cur && lines.length < 2) lines.push(cur.replace(/[,:;\s]+$/, ''))
  return lines.length ? lines : [text.slice(0, maxChars).replace(/[,:;\s]+$/, '')]
}

function compactContainerTitle(title: string, maxChars = 26): string {
  const stripped = title
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\bSelective State-Space Scan Block\b/i, 'Selective SSM Block')
    .replace(/\bDual-Stream & Single-Stream\b/i, 'Dual/Single-Stream')
    .trim()
  if (stripped.length <= maxChars) return stripped
  const words = stripped.split(/\s+/)
  let acc = ''
  for (const w of words) {
    const next = acc ? `${acc} ${w}` : w
    if (next.length > maxChars) break
    acc = next
  }
  const clean = (acc || stripped.slice(0, maxChars)).replace(/[\s,&+:;-]+$/, '').trim()
  return clean || stripped.slice(0, maxChars).trim()
}

function shouldAutoExpandPreset2(node: SemanticNode, rowIdx: number, totalRows: number, alreadyExpandedCount: number): boolean {
  if (alreadyExpandedCount >= 3) return false
  const isTerminalRow = totalRows > 2 && (rowIdx === 0 || rowIdx === totalRows - 1)
  if (!isTerminalRow) return true
  const rc = typeof node.details?.repeatCount === 'number' ? node.details.repeatCount : 1
  if (rc > 1) return true
  const ck = String(node.details?.componentKind || '')
  return ck === 'dit_block' || ck === 'unet_down' || ck === 'unet_up' || ck === 'moe_router'
}

function layoutComposableInsetContent(
  node: SemanticNode,
  shown: SemanticNode[],
  insetX: number,
  insetY: number,
  insetW: number,
  allNodes: Map<string, LayoutedNode>
): { subChildren: LayoutedNode[]; subEdges: DataflowEdge[]; insetH: number } {
  const ck = String(node.details?.componentKind || '')
  const subChildren: LayoutedNode[] = []
  const subEdges: DataflowEdge[] = []
  const cx = insetX + insetW / 2
  const innerPadX = 24
  const fullW = insetW - innerPadX * 2
  const halfW = (fullW - 22) / 2
  const thirdW = (fullW - 36) / 3
  const childH = 54

  // Place top-to-bottom vertically (matching native inset direction & Raschka's top-to-bottom sub-diagrams or bottom-to-top;
  // Raschka's MoE/SwiGLU/GQA insets flow bottom-to-top just like the main spine!). Let's lay them cleanly bottom-to-top or structured top-to-bottom rows:
  // Actually native `magnifiedInsets` in layout.ts flow top-to-bottom from `iy = insetY + 46` with bottom-up/top-down arrows matching `subChildren`.
  // Here we match Raschka's crisp bottom-to-top micro-topology inside the dotted frame!
  const firstMod = shown[0]
  const secondMod = shown[1]
  const thirdMod = shown[2]
  const restMods = shown.slice(3)

  // Determine structural micro-pattern based on componentKind and number of core submodules
  if (ck === 'moe_router' && shown.length >= 3) {
    // Raschka MoE Inset: Bottom Router -> Parallel [Expert 1, Expert N, Shared] -> Top Residual/Add summary (or first/second/third modules)
    const rowTopY = insetY + 48
    const rowMidY = rowTopY + childH + 28
    const rowBotY = rowMidY + childH + 28

    // Row top (merge/combine = thirdMod), Row mid (parallel experts = secondMod + rest split), Row bot (router = firstMod)
    const topL = makeLayoutedNode(thirdMod, cx, rowTopY, Math.min(340, fullW), childH, false)
    subChildren.push(topL)
    allNodes.set(topL.id, topL)

    const expNode = makeLayoutedNode(secondMod, cx - halfW / 2 - 11, rowMidY, halfW, childH, false)
    subChildren.push(expNode)
    allNodes.set(expNode.id, expNode)

    const branchRightSrc = restMods[0] ?? { ...secondMod, id: `${secondMod.id}_shared`, label: 'Shared / Residual', sublabel: 'Parallel Path' }
    const sharedL = makeLayoutedNode(branchRightSrc, cx + halfW / 2 + 11, rowMidY, halfW, childH, false)
    subChildren.push(sharedL)
    if (!restMods[0]) allNodes.set(sharedL.id, sharedL)
    else allNodes.set(sharedL.id, sharedL)

    const botL = makeLayoutedNode(firstMod, cx, rowBotY, Math.min(280, fullW), childH, false)
    subChildren.push(botL)
    allNodes.set(botL.id, botL)

    subEdges.push(
      { fromId: botL.id, toId: expNode.id, fromX: botL.cx - 32, fromY: botL.topY, toX: expNode.cx, toY: expNode.bottomY + 2 },
      { fromId: botL.id, toId: sharedL.id, fromX: botL.cx + 32, fromY: botL.topY, toX: sharedL.cx, toY: sharedL.bottomY + 2 },
      { fromId: expNode.id, toId: topL.id, fromX: expNode.cx, fromY: expNode.topY, toX: topL.cx - 24, toY: topL.bottomY + 2 },
      { fromId: sharedL.id, toId: topL.id, fromX: sharedL.cx, fromY: sharedL.topY, toX: topL.cx + 24, toY: topL.bottomY + 2 },
    )

    let iy = rowBotY + childH + 18
    if (restMods.length > 1) {
      for (const extra of restMods.slice(1, 5)) {
        const exL = makeLayoutedNode(extra, cx, iy, fullW, 38, false)
        subChildren.push(exL)
        allNodes.set(exL.id, exL)
        iy += 46
      }
    }
    return { subChildren, subEdges, insetH: Math.max(120, iy - insetY + 10) }
  }

  if (
    (ck === 'attention_block' || ck === 'dit_block' || ck === 'cross_attention' || ck === 'ssm_scan' || ck === 'linear_rnn') &&
    shown.length >= 3
  ) {
    // Raschka Dual-Branch / Q-K-V Inset: bottom input/stem -> side-by-side branch ops -> top merge/output
    const rowTopY = insetY + 48
    const rowMidY = rowTopY + childH + 28
    const hasFour = shown.length >= 4 && !restMods[0]?.id.includes('__tensor_')
    const rowBotY = hasFour ? rowMidY + childH + 28 : rowMidY + childH + 28

    if (hasFour) {
      const m4 = restMods[0]
      const topL = makeLayoutedNode(m4, cx, rowTopY, Math.min(360, fullW), childH, false)
      const leftMid = makeLayoutedNode(secondMod, cx - halfW / 2 - 11, rowMidY, halfW, childH, false)
      const rightMid = makeLayoutedNode(thirdMod, cx + halfW / 2 + 11, rowMidY, halfW, childH, false)
      const botL = makeLayoutedNode(firstMod, cx, rowBotY, Math.min(360, fullW), childH, false)
      subChildren.push(topL, leftMid, rightMid, botL)
      subChildren.forEach(s => allNodes.set(s.id, s))
      subEdges.push(
        { fromId: botL.id, toId: leftMid.id, fromX: botL.cx - 36, fromY: botL.topY, toX: leftMid.cx, toY: leftMid.bottomY + 2 },
        { fromId: botL.id, toId: rightMid.id, fromX: botL.cx + 36, fromY: botL.topY, toX: rightMid.cx, toY: rightMid.bottomY + 2 },
        { fromId: leftMid.id, toId: topL.id, fromX: leftMid.cx, fromY: leftMid.topY, toX: topL.cx - 36, toY: topL.bottomY + 2 },
        { fromId: rightMid.id, toId: topL.id, fromX: rightMid.cx, fromY: rightMid.topY, toX: topL.cx + 36, toY: topL.bottomY + 2 },
      )
      let iy = rowBotY + childH + 16
      for (const extra of restMods.slice(1, 5)) {
        const exL = makeLayoutedNode(extra, cx, iy, fullW, 38, false)
        subChildren.push(exL)
        allNodes.set(exL.id, exL)
        iy += 46
      }
      return { subChildren, subEdges, insetH: Math.max(120, iy - insetY + 10) }
    }

    // 3 core modules: side-by-side first two feeding top third module
    const topL = makeLayoutedNode(thirdMod, cx, rowTopY, Math.min(380, fullW), childH, false)
    const botL1 = makeLayoutedNode(firstMod, cx - halfW / 2 - 11, rowMidY, halfW, childH, false)
    const botL2 = makeLayoutedNode(secondMod, cx + halfW / 2 + 11, rowMidY, halfW, childH, false)
    subChildren.push(topL, botL1, botL2)
    subChildren.forEach(s => allNodes.set(s.id, s))
    subEdges.push(
      { fromId: botL1.id, toId: topL.id, fromX: botL1.cx, fromY: botL1.topY, toX: topL.cx - 34, toY: topL.bottomY + 2 },
      { fromId: botL2.id, toId: topL.id, fromX: botL2.cx, fromY: botL2.topY, toX: topL.cx + 34, toY: topL.bottomY + 2 },
    )
    let iy = rowMidY + childH + 16
    for (const extra of restMods.slice(0, 4)) {
      const exL = makeLayoutedNode(extra, cx, iy, fullW, 38, false)
      subChildren.push(exL)
      allNodes.set(exL.id, exL)
      iy += 46
    }
    return { subChildren, subEdges, insetH: Math.max(120, iy - insetY + 10) }
  }

  // Stepped bottom-to-top pyramid / progressive chain (VAEs, U-Nets, Audio, Vocoders, GNNs, Trees, Worlds)
  const coreMods = shown.filter(s => !s.id.includes('__tensor_'))
  const tensorMods = shown.filter(s => s.id.includes('__tensor_')).slice(0, 4)
  const ordered = coreMods.length > 0 ? [...coreMods].reverse() : [...shown].reverse()
  const isShrinkUp = ck === 'vae_encoder' || ck === 'unet_down'
  const isExpandUp = ck === 'vae_decoder' || ck === 'unet_up' || ck === 'vocoder_synth'

  let iy = insetY + 46
  for (let idx = 0; idx < ordered.length; idx++) {
    const ch = ordered[idx]
    const nCore = Math.max(1, ordered.length - 1)
    const frac = idx / nCore
    const dynW = isShrinkUp
      ? Math.round(fullW * (0.64 + 0.34 * frac))
      : isExpandUp
        ? Math.round(fullW * (0.98 - 0.34 * frac))
        : thirdW > 90 && ordered.length === 1
          ? fullW
          : fullW - 12
    const chL = makeLayoutedNode(ch, cx, iy, Math.min(fullW, Math.max(240, dynW)), childH, false)
    subChildren.push(chL)
    allNodes.set(chL.id, chL)
    if (subChildren.length > 1) {
      const prev = subChildren[subChildren.length - 2]
      subEdges.push({
        fromId: chL.id,
        toId: prev.id,
        fromX: chL.cx,
        fromY: chL.topY,
        toX: prev.cx,
        toY: prev.bottomY + 2,
      })
    }
    iy += childH + 18
  }

  // Verified SafeTensors leaves cleanly aligned in 2-column compact row at bottom of inset
  for (let ti = 0; ti < tensorMods.length; ti += 2) {
    const pair = tensorMods.slice(ti, ti + 2)
    if (pair.length === 2) {
      const l1 = makeLayoutedNode(pair[0], cx - halfW / 2 - 11, iy, halfW, 38, false)
      const l2 = makeLayoutedNode(pair[1], cx + halfW / 2 + 11, iy, halfW, 38, false)
      subChildren.push(l1, l2)
      allNodes.set(l1.id, l1)
      allNodes.set(l2.id, l2)
    } else {
      const l1 = makeLayoutedNode(pair[0], cx, iy, fullW, 38, false)
      subChildren.push(l1)
      allNodes.set(l1.id, l1)
    }
    iy += 46
  }

  return { subChildren, subEdges, insetH: Math.max(115, iy - insetY + 10) }
}

function shouldUnfoldOnSpine(
  node: SemanticNode,
  rowIsDual: boolean,
  unfoldedSoFar: number
): boolean {
  if (rowIsDual) return false
  const explicit = node.details?.innerBlocks as Custom2DInnerBlock[] | undefined
  if (explicit && explicit.length >= 2) return unfoldedSoFar < 4
  if (unfoldedSoFar >= 3) return false
  const rc = typeof node.details?.repeatCount === 'number' ? node.details.repeatCount : 1
  const ok = String(node.details?.opKind || '')
  if (rc > 1) return true
  return ok === 'attention' || ok === 'cross_attention' || ok === 'moe' || ok === 'ssm'
}

function buildInnerBlocksForNode(
  node: SemanticNode,
  isPrimaryCore: boolean
): Custom2DInnerBlock[] {
  const explicit = node.details?.innerBlocks as Custom2DInnerBlock[] | undefined
  if (explicit && explicit.length >= 2) return explicit

  const ck = String(node.details?.componentKind || '')
  const ok = String(node.details?.opKind || '')
  const lbl = node.label

  if (ck === 'dit_block') {
    const base: Custom2DInnerBlock[] = [
      { idSuffix: 'adaln1', label: 'AdaLN-Zero Shift & Scale', kind: 'norm' },
      { idSuffix: 'hero', label: lbl, sublabel: node.shape_str ?? undefined, kind: 'attn', expandable: true },
      { idSuffix: 'res1', label: '+', kind: 'residual' },
    ]
    if (isPrimaryCore) {
      base.push(
        { idSuffix: 'xattn', label: 'Condition Cross-Attention', kind: 'cross_attn' },
        { idSuffix: 'res2', label: '+', kind: 'residual' },
        { idSuffix: 'norm2', label: 'AdaLN Pre-FFN Norm', kind: 'norm' },
        { idSuffix: 'ffn', label: 'SwiGLU Feed Forward', kind: 'ffn', expandable: true },
        { idSuffix: 'res3', label: '+', kind: 'residual' }
      )
    }
    return base
  }

  if (ck === 'unet_down' || ck === 'unet_up' || ck === 'unet_bottleneck') {
    const base: Custom2DInnerBlock[] = [
      { idSuffix: 'gn', label: 'GroupNorm + SiLU', kind: 'norm' },
      { idSuffix: 'hero', label: lbl, sublabel: node.shape_str ?? undefined, kind: 'conv', expandable: true },
      { idSuffix: 'res1', label: '+', kind: 'residual' },
    ]
    if (isPrimaryCore) {
      base.push(
        { idSuffix: 'sattn', label: 'Spatial Self & Cross-Attn', kind: 'attn', expandable: true },
        {
          idSuffix: 'resample',
          label: ck === 'unet_up' ? '2x Nearest Upsample Conv' : ck === 'unet_down' ? '2x Strided Downsample' : 'Bottleneck ResNet Block',
          kind: 'pool',
        }
      )
    }
    return base
  }

  if (ck === 'vae_encoder' || ck === 'vae_decoder') {
    return [
      { idSuffix: 'gn', label: 'GroupNorm + SiLU', kind: 'norm' },
      { idSuffix: 'hero', label: lbl, sublabel: node.shape_str ?? undefined, kind: 'conv', expandable: true },
      { idSuffix: 'res1', label: '+', kind: 'residual' },
    ]
  }

  if (ck === 'moe_router' || ok === 'moe') {
    return [
      { idSuffix: 'norm1', label: 'RMSNorm', kind: 'norm' },
      { idSuffix: 'hero', label: lbl, sublabel: node.shape_str ?? undefined, kind: 'moe', expandable: true },
      { idSuffix: 'res1', label: '+', kind: 'residual' },
    ]
  }

  if (ck === 'ssm_scan' || ck === 'linear_rnn' || ok === 'ssm' || ok === 'rnn') {
    return [
      { idSuffix: 'norm1', label: 'Pre-RMSNorm', kind: 'norm' },
      { idSuffix: 'hero', label: lbl, sublabel: node.shape_str ?? undefined, kind: 'ssm', expandable: true },
      { idSuffix: 'res1', label: '+', kind: 'residual' },
    ]
  }

  if (ok === 'cross_attention' || ck === 'cross_attention') {
    return [
      { idSuffix: 'norm1', label: 'Pre-Norm Query Stream', kind: 'norm' },
      { idSuffix: 'hero', label: lbl, sublabel: node.shape_str ?? undefined, kind: 'cross_attn', expandable: true },
      { idSuffix: 'res1', label: '+', kind: 'residual' },
    ]
  }

  const stack: Custom2DInnerBlock[] = [
    { idSuffix: 'norm1', label: 'Pre-LayerNorm', kind: 'norm' },
    { idSuffix: 'hero', label: lbl, sublabel: node.shape_str ?? undefined, kind: ok === 'conv' ? 'conv' : 'attn', expandable: true },
    { idSuffix: 'res1', label: '+', kind: 'residual' },
  ]
  if (isPrimaryCore) {
    stack.push(
      { idSuffix: 'norm2', label: 'Post-Op LayerNorm', kind: 'norm' },
      { idSuffix: 'ffn', label: 'Feed Forward MLP', kind: 'ffn', expandable: true },
      { idSuffix: 'res2', label: '+', kind: 'residual' }
    )
  }
  return stack
}

function innerBlockDimensions(kind: Custom2DInnerBlock['kind']): { w: number; h: number } {
  switch (kind) {
    case 'residual':
      return { w: 28, h: 28 }
    case 'norm':
      return { w: 360, h: 42 }
    case 'ffn':
    case 'moe':
      return { w: 360, h: 46 }
    case 'attn':
    case 'cross_attn':
      return { w: 430, h: 78 }
    default:
      return { w: 410, h: 58 }
  }
}

function innerBlockToSemanticNode(
  parent: SemanticNode,
  mb: Custom2DInnerBlock,
  isHero: boolean,
  ir: SubfamilyEngineIR
): SemanticNode {
  if (isHero) {
    const heroKind: SemanticNode['kind'] =
      mb.kind === 'attn'
        ? 'attention'
        : mb.kind === 'cross_attn'
          ? 'cross_attention'
          : mb.kind === 'ffn' || mb.kind === 'moe'
            ? 'vision_ffn'
            : parent.kind
    return {
      ...parent,
      id: parent.id,
      kind: heroKind,
      label: mb.label || parent.label,
      sublabel: mb.sublabel ?? parent.sublabel,
      is_expandable: mb.expandable ?? parent.is_expandable,
      details: {
        ...parent.details,
        opKind:
          mb.kind === 'attn'
            ? 'attention'
            : mb.kind === 'cross_attn'
              ? 'cross_attention'
              : mb.kind === 'conv'
                ? 'conv'
                : mb.kind === 'ssm'
                  ? 'ssm'
                  : mb.kind === 'scheduler'
                    ? 'sampler'
                    : parent.details?.opKind,
      },
    }
  }

  const kind: SemanticNode['kind'] =
    mb.kind === 'residual'
      ? 'residual_add_1'
      : mb.kind === 'attn'
        ? 'attention'
        : mb.kind === 'cross_attn'
          ? 'cross_attention'
          : mb.kind === 'ffn' || mb.kind === 'moe'
            ? 'vision_ffn'
            : 'structural_component'

  const opKind: ConcreteTopologyNode['opKind'] =
    mb.kind === 'norm'
      ? 'norm' as any
      : mb.kind === 'attn'
        ? 'attention'
        : mb.kind === 'cross_attn'
          ? 'cross_attention'
          : mb.kind === 'conv'
            ? 'conv'
            : mb.kind === 'pool'
              ? 'pool'
              : mb.kind === 'ssm'
                ? 'ssm'
                : mb.kind === 'scheduler'
                  ? 'sampler'
                  : 'projector'

  return {
    id: `${parent.id}__${mb.idSuffix}`,
    kind,
    label: mb.label,
    sublabel: mb.sublabel ?? mb.shape,
    parent: parent.id,
    shape_str: mb.shape ?? null,
    params: null,
    verified_params: null,
    param_source: parent.param_source,
    is_expandable: Boolean(mb.expandable),
    default_detail_level: parent.default_detail_level,
    description: parent.description,
    details: {
      domainFamily: ir.domainFamily,
      subfamilyId: ir.subfamilyId,
      opKind,
      componentKind: mb.kind === 'scheduler' ? 'timestep_schedule' : undefined,
      isInnerSubblock: true,
    },
  }
}

export function computeComposableDiagramLayout(
  root: SemanticNode,
  spec: ArchSpec,
  state: WorkspaceState
): DiagramLayout {
  if (state.focusedNodeId) {
    const hit = findNodeRecursive(root, state.focusedNodeId)
    if (hit) return computeComposableFocusLayout(hit, spec)
  }

  const ir = spec.subfamilyGraph!
  const nodes = root.children ?? []
  const allNodes = new Map<string, LayoutedNode>()
  const rootNodes: LayoutedNode[] = []
  const spineEdges: DataflowEdge[] = []
  const residualRails: DiagramLayout['residualRails'] = []
  const skipRails: NonNullable<DiagramLayout['skipRails']> = []
  const residualAddNodes: NonNullable<DiagramLayout['residualAddNodes']> = []
  const sidePills: NonNullable<DiagramLayout['sidePills']> = []
  const magnifiedInsets: MagnifiedInset[] = []
  const structuralContainers: NonNullable<DiagramLayout['structuralContainers']> = []
  const callouts: DiagramLayout['callouts'] = []

  const hasBranches = nodes.some(n => n.details?.column === 'left' || n.details?.column === 'right')
  // Generous left gutter (>= 440px) so right-aligned callouts, curly braces, and side-pills NEVER collide
  const baseCx = hasBranches ? 860 : 740

  // Group into bottom-to-top rows (left/right side-by-side when both appear sequentially)
  type RowGroup = { items: SemanticNode[]; isDual: boolean }
  const rows: RowGroup[] = []
  let i = 0
  while (i < nodes.length) {
    const cur = nodes[i]
    const next = nodes[i + 1]
    if (
      cur.details?.column === 'left' &&
      next &&
      next.details?.column === 'right'
    ) {
      rows.push({ items: [cur, next], isDual: true })
      i += 2
    } else {
      rows.push({ items: [cur], isDual: false })
      i += 1
    }
  }

  // Render bottom-to-top: top row is final stage (head/output)
  const reversedRows = [...rows].reverse()
  const boxH = 82
  const rowGap = 98
  let y = 250
  const detailed = state.preset >= 2
  let autoExpandedCount = 0
  let unfoldedCount = 0
  const insetW = 620
  const maxContentRight = hasBranches ? baseCx + 515 : baseCx + 350
  const insetX = maxContentRight + 175
  let nextInsetY = 148

  const stageEntryBottom = new Map<string, LayoutedNode>()
  const stageExitTop = new Map<string, LayoutedNode>()
  const rowIndexByStageId = new Map<string, number>()

  const rowLayoutItems: {
    rowIdx: number
    items: LayoutedNode[]
    topItems: LayoutedNode[]
    bottomItems: LayoutedNode[]
    isDual: boolean
    isRepeat: boolean
    isUnfolded: boolean
    repeatCount: number
    stageTitle: string
  }[] = []

  for (let rIdx = 0; rIdx < reversedRows.length; rIdx++) {
    const row = reversedRows[rIdx]
    const rowLayouted: LayoutedNode[] = []
    let rowRepeatCount = 1
    let rowUnfolded = false
    let stageTitle = row.items[0]?.label || 'Stage'
    for (const it of row.items) rowIndexByStageId.set(it.id, rIdx)

    if (row.isDual && row.items.length === 2) {
      const [leftN, rightN] = row.items
      const w = 410
      const lx = baseCx - 226
      const rx = baseCx + 226
      const lAuto =
        state.preset >= 3
          ? (leftN.children?.length ?? 0) > 0
          : detailed && (leftN.children?.length ?? 0) > 0 && shouldAutoExpandPreset2(leftN, rIdx, reversedRows.length, autoExpandedCount)
      const rAuto =
        state.preset >= 3
          ? (rightN.children?.length ?? 0) > 0
          : detailed && (rightN.children?.length ?? 0) > 0 && shouldAutoExpandPreset2(rightN, rIdx, reversedRows.length, autoExpandedCount + (lAuto ? 1 : 0))
      const lExpanded = !state.collapsedIds.has(leftN.id) && (state.expandedIds.has(leftN.id) || lAuto)
      const rExpanded = !state.collapsedIds.has(rightN.id) && (state.expandedIds.has(rightN.id) || rAuto)
      if (lExpanded) autoExpandedCount++
      if (rExpanded) autoExpandedCount++

      const ln = makeLayoutedNode(leftN, lx, y, w, boxH, lExpanded)
      const rn = makeLayoutedNode(rightN, rx, y, w, boxH, rExpanded)
      rootNodes.push(ln, rn)
      rowLayouted.push(ln, rn)
      allNodes.set(ln.id, ln)
      allNodes.set(rn.id, rn)
      stageEntryBottom.set(leftN.id, ln)
      stageExitTop.set(leftN.id, ln)
      stageEntryBottom.set(rightN.id, rn)
      stageExitTop.set(rightN.id, rn)

      const lRep = typeof leftN.details?.repeatCount === 'number' ? leftN.details.repeatCount : 1
      const rRep = typeof rightN.details?.repeatCount === 'number' ? rightN.details.repeatCount : 1
      rowRepeatCount = Math.max(lRep, rRep)

      // Expand right/left detailed nodes cleanly into non-overlapping insets
      for (const [semNode, layNode, expFlag] of [
        [rightN, rn, rExpanded],
        [leftN, ln, lExpanded],
      ] as const) {
        if (expFlag && semNode.children && semNode.children.length > 0) {
          const baseKids = state.preset >= 3 ? semNode.children : semNode.children.filter(s => !s.id.includes('__tensor_'))
          const shown = (baseKids.length > 0 ? baseKids : semNode.children).slice(0, state.preset === 3 ? 10 : 6)
          const insetTop = Math.max(nextInsetY, Math.min(layNode.topY - 24, nextInsetY + 40))
          const { subChildren, subEdges, insetH } = layoutComposableInsetContent(
            semNode,
            shown,
            insetX,
            insetTop,
            insetW,
            allNodes
          )
          const insetKind = insetKindForNode(semNode)
          magnifiedInsets.push({
            id: `inset_${semNode.id}`,
            kind: insetKind,
            sourceNodeId: semNode.id,
            title: `${semNode.label}${typeof semNode.details?.repeatCount === 'number' && semNode.details.repeatCount > 1 ? ` (${semNode.details.repeatCount}×)` : ''}`,
            x: insetX,
            y: insetTop,
            width: insetW,
            height: insetH,
            sourceX: layNode.rightX,
            sourceTopY: layNode.topY + 6,
            sourceBottomY: layNode.bottomY - 6,
            children: subChildren,
            edges: subEdges,
          })
          nextInsetY = insetTop + insetH + 28
        }
      }

      rowLayoutItems.push({
        rowIdx: rIdx,
        items: rowLayouted,
        topItems: [ln, rn],
        bottomItems: [ln, rn],
        isDual: true,
        isRepeat: rowRepeatCount > 1,
        isUnfolded: false,
        repeatCount: rowRepeatCount,
        stageTitle: `${leftN.label} & ${rightN.label}`,
      })
      y += boxH + rowGap
    } else {
      const node = row.items[0]
      const col = node.details?.column
      const cx = col === 'left' ? baseCx - 165 : col === 'right' ? baseCx + 165 : baseCx
      const rep = typeof node.details?.repeatCount === 'number' ? node.details.repeatCount : 1
      rowRepeatCount = rep
      const autoExp =
        state.preset >= 3
          ? (node.children?.length ?? 0) > 0
          : detailed && (node.children?.length ?? 0) > 0 && shouldAutoExpandPreset2(node, rIdx, reversedRows.length, autoExpandedCount)
      const isExpanded = !state.collapsedIds.has(node.id) && (state.expandedIds.has(node.id) || autoExp)
      if (isExpanded) autoExpandedCount++

      let anchorLay: LayoutedNode
      if (shouldUnfoldOnSpine(node, false, unfoldedCount)) {
        const isPrimaryCore =
          unfoldedCount === 0 &&
          (rep > 1 ||
            node.details?.opKind === 'attention' ||
            node.details?.componentKind === 'dit_block' ||
            node.details?.componentKind === 'unet_down' ||
            Boolean((node.details?.innerBlocks as Custom2DInnerBlock[] | undefined)?.length))
        unfoldedCount++
        rowUnfolded = true

        const microsBottomToTop = buildInnerBlocksForNode(node, isPrimaryCore)
        const visualOrder = [...microsBottomToTop].reverse()
        let heroIdx = visualOrder.findIndex(m => m.idSuffix === 'hero')
        if (heroIdx < 0) {
          heroIdx = visualOrder.findIndex(
            m => m.kind === 'attn' || m.kind === 'cross_attn' || m.kind === 'conv' || m.kind === 'moe' || m.kind === 'ssm'
          )
        }
        if (heroIdx < 0) heroIdx = Math.floor(visualOrder.length / 2)

        let curY = y + 36
        const microGap = 18
        for (let k = 0; k < visualOrder.length; k++) {
          const mb = visualOrder[k]
          const isHero = k === heroIdx
          const dims = innerBlockDimensions(mb.kind)
          const semMicro = innerBlockToSemanticNode(node, mb, isHero, ir)
          const lay = makeLayoutedNode(semMicro, cx, curY, dims.w, dims.h, isHero ? isExpanded : false)
          rootNodes.push(lay)
          rowLayouted.push(lay)
          allNodes.set(lay.id, lay)
          curY += dims.h + microGap
        }

        // Bottom-to-top internal arrows and right-side orthogonal residual skip rails
        for (let k = 0; k < rowLayouted.length; k++) {
          const cur = rowLayouted[k]
          if (k > 0) {
            const above = rowLayouted[k - 1]
            spineEdges.push({
              fromId: cur.id,
              toId: above.id,
              fromX: cur.cx,
              fromY: cur.topY,
              toX: above.cx,
              toY: above.bottomY + 2,
              style: 'solid',
            })
          }
          if (cur.kind === 'residual_add_1') {
            // Find the branch entry block (stop right before any previous residual above cur in visualOrder)
            let spanIdx = Math.min(rowLayouted.length - 1, k + 2)
            for (let b = k + 1; b < rowLayouted.length; b++) {
              if (rowLayouted[b].kind === 'residual_add_1') {
                spanIdx = b - 1
                break
              }
              spanIdx = b
            }
            const spanBottom = rowLayouted[spanIdx]
            const nextLower = rowLayouted[spanIdx + 1]
            const startY = nextLower
              ? Math.round((spanBottom.bottomY + nextLower.topY) / 2)
              : spanBottom.bottomY + 10
            const railX = cx + 238
            const plusCy = cur.topY + 14
            residualRails.push({
              startCx: cur.cx,
              startY,
              railX,
              endY: plusCy,
              endCx: cur.cx + 14,
            })
          }
        }

        stageExitTop.set(node.id, rowLayouted[0])
        stageEntryBottom.set(node.id, rowLayouted[rowLayouted.length - 1])
        anchorLay = rowLayouted[heroIdx]
        y = curY + 78
      } else {
        const w = node.kind === 'structural_repeat' ? 500 : 470
        const singleH = 74
        const ln = makeLayoutedNode(node, cx, y, w, singleH, isExpanded)
        rootNodes.push(ln)
        rowLayouted.push(ln)
        allNodes.set(ln.id, ln)
        stageEntryBottom.set(node.id, ln)
        stageExitTop.set(node.id, ln)
        anchorLay = ln

        if (rIdx > 0 && rIdx < reversedRows.length - 1 && hasResidualSkip(node)) {
          const railX = ln.rightX + 34
          const plusCy = ln.topY - 22
          residualAddNodes.push({ cx: ln.cx, cy: plusCy, r: 12 })
          residualRails.push({
            startCx: ln.cx,
            startY: ln.bottomY + 16,
            railX,
            endY: plusCy,
            endCx: ln.cx + 12,
          })
        }
        y += singleH + 92
      }

      // Left-side conditioning pill anchored cleanly on the hero op
      const condPill = rIdx > 0 && !col ? sidePillForComposable(node) : null
      if (condPill) {
        const pw = 152
        const ph = condPill.sublabel ? 46 : 38
        const px = anchorLay.leftX - 42 - pw
        const py = anchorLay.y + (anchorLay.height - ph) / 2
        sidePills.push({
          x: px,
          y: py,
          w: pw,
          h: ph,
          label: condPill.label,
          sublabel: condPill.sublabel,
          targetX: anchorLay.leftX - 2,
          targetY: anchorLay.y + anchorLay.height / 2,
          cls: condPill.cls,
        })
      }

      if (isExpanded && node.children && node.children.length > 0) {
        const baseKids = state.preset >= 3 ? node.children : node.children.filter(s => !s.id.includes('__tensor_'))
        const shown = (baseKids.length > 0 ? baseKids : node.children).slice(0, state.preset === 3 ? 10 : 6)
        const insetTop = Math.max(nextInsetY, anchorLay.topY - 30)
        const { subChildren, subEdges, insetH } = layoutComposableInsetContent(
          node,
          shown,
          insetX,
          insetTop,
          insetW,
          allNodes
        )
        const insetKind = insetKindForNode(node)
        magnifiedInsets.push({
          id: `inset_${node.id}`,
          kind: insetKind,
          sourceNodeId: node.id,
          title: `${node.label}${typeof node.details?.repeatCount === 'number' && node.details.repeatCount > 1 ? ` (${node.details.repeatCount}×)` : ''}`,
          x: insetX,
          y: insetTop,
          width: insetW,
          height: insetH,
          sourceX: anchorLay.rightX,
          sourceTopY: anchorLay.topY + 6,
          sourceBottomY: anchorLay.bottomY - 6,
          children: subChildren,
          edges: subEdges,
        })
        nextInsetY = insetTop + insetH + 28
      }

      rowLayoutItems.push({
        rowIdx: rIdx,
        items: rowLayouted,
        topItems: [rowLayouted[0]],
        bottomItems: [rowLayouted[rowLayouted.length - 1]],
        isDual: false,
        isRepeat: rowRepeatCount > 1,
        isUnfolded: rowUnfolded,
        repeatCount: rowRepeatCount,
        stageTitle,
      })
    }
  }

  // Compute containers first, then tightly wrap outerContainer around all inner containers, braces, and rails
  const contentMinX = Math.min(...rootNodes.map(n => n.leftX))
  const contentMaxX = Math.max(...rootNodes.map(n => n.rightX))
  const contentMinY = Math.min(...rootNodes.map(n => n.topY))
  const contentMaxY = Math.max(...rootNodes.map(n => n.bottomY))
  const outerContainer = {
    x: contentMinX - 88,
    y: contentMinY - 54,
    w: contentMaxX - contentMinX + 176,
    h: contentMaxY - contentMinY + 106,
  }

  // Group repeated OR unfolded core stages into nested block container(s) with left curly brace `{ N x`
  type RepeatGroup = { startRow: number; endRow: number; count: number; items: LayoutedNode[]; title: string }
  const repGroups: RepeatGroup[] = []
  let curGroup: RepeatGroup | null = null
  for (const rowMeta of rowLayoutItems) {
    if (rowMeta.isRepeat || rowMeta.isUnfolded) {
      const sameRun =
        curGroup &&
        curGroup.endRow === rowMeta.rowIdx - 1 &&
        curGroup.count === rowMeta.repeatCount &&
        !rowMeta.isUnfolded
      if (sameRun && curGroup) {
        curGroup.endRow = rowMeta.rowIdx
        curGroup.items.push(...rowMeta.items)
      } else {
        curGroup = {
          startRow: rowMeta.rowIdx,
          endRow: rowMeta.rowIdx,
          count: rowMeta.repeatCount,
          items: [...rowMeta.items],
          title: rowMeta.stageTitle,
        }
        repGroups.push(curGroup)
      }
    } else {
      curGroup = null
    }
  }

  let repeatedBlockContainer: DiagramLayout['repeatedBlockContainer'] | undefined
  if (repGroups.length === 1) {
    const g = repGroups[0]
    const gxMin = Math.min(...g.items.map(n => n.leftX)) - 42
    const gxMax = Math.max(...g.items.map(n => n.rightX)) + 64
    const gyMin = Math.min(...g.items.map(n => n.topY)) - 44
    const gyMax = Math.max(...g.items.map(n => n.bottomY)) + 24
    repeatedBlockContainer = {
      x: gxMin,
      y: gyMin,
      w: gxMax - gxMin,
      h: gyMax - gyMin,
      numLayers: g.count,
      label: g.count > 1 ? `${g.count} × ${compactContainerTitle(g.title, 28)}` : compactContainerTitle(g.title, 32),
    }
  } else if (repGroups.length > 1) {
    for (const g of repGroups) {
      const gxMin = Math.min(...g.items.map(n => n.leftX)) - 42
      const gxMax = Math.max(...g.items.map(n => n.rightX)) + 64
      const gyMin = Math.min(...g.items.map(n => n.topY)) - 46
      const gyMax = Math.max(...g.items.map(n => n.bottomY)) + 24
      structuralContainers.push({
        x: gxMin,
        y: gyMin,
        w: gxMax - gxMin,
        h: gyMax - gyMin,
        label: g.count > 1 ? `${g.count} × ${compactContainerTitle(g.title, 28)}` : compactContainerTitle(g.title, 32),
        repeatCount: g.count,
      })
    }
  }

  // Re-position sidePills cleanly just outside the repeated block / outer left edge so braces and pills don't overlap
  const blkLeftBound = repeatedBlockContainer
    ? repeatedBlockContainer.x
    : structuralContainers.length > 0
      ? Math.min(...structuralContainers.map(s => s.x))
      : outerContainer.x
  for (const sp of sidePills) {
    sp.x = Math.min(sp.x, blkLeftBound - sp.w - 42)
  }

  // Connect bottom-to-top DAG edges cleanly; route multi-row skip jumps on the right outside braces/containers
  let skipIdx = 0
  for (const e of ir.edges) {
    const src = stageExitTop.get(e.from) ?? allNodes.get(e.from)
    const dst = stageEntryBottom.get(e.to) ?? allNodes.get(e.to)
    if (!src || !dst) continue
    const srcRow = rowIndexByStageId.get(e.from) ?? 0
    const dstRow = rowIndexByStageId.get(e.to) ?? 0
    const isSkipJump = Math.abs(srcRow - dstRow) > 1
    if (srcRow === dstRow) {
      const goRight = dst.cx >= src.cx
      spineEdges.push({
        fromId: src.id,
        toId: dst.id,
        fromX: goRight ? src.rightX : src.leftX,
        fromY: src.y + src.height / 2,
        toX: goRight ? dst.leftX - 3 : dst.rightX + 3,
        toY: dst.y + dst.height / 2,
        label: e.label,
        style: e.dashed ? 'dashed' : 'solid',
      })
    } else if (isSkipJump) {
      const baseRight = Math.max(
        src.rightX,
        dst.rightX,
        ...(structuralContainers.map(s => s.x + s.w)),
        repeatedBlockContainer ? repeatedBlockContainer.x + repeatedBlockContainer.w : 0,
        ...residualRails.map(rr => rr.railX)
      )
      skipRails.push({
        fromX: src.rightX + 2,
        fromY: src.y + src.height / 2,
        railX: baseRight + 34 + skipIdx * 30,
        toX: dst.rightX + 2,
        toY: dst.y + dst.height / 2,
        label: e.label ? (e.label.toLowerCase().startsWith('skip') ? e.label : `skip: ${e.label}`) : 'skip',
      })
      skipIdx++
    } else {
      spineEdges.push({
        fromId: src.id,
        toId: dst.id,
        fromX: src.cx,
        fromY: src.topY,
        toX: dst.cx,
        toY: dst.bottomY + 3,
        label: e.label,
        style: e.dashed ? 'dashed' : 'solid',
      })
    }
  }

  const containerLeftsWithBrace: number[] = []
  const containerRights: number[] = []
  const containerTops: number[] = []
  const containerBots: number[] = []
  if (repeatedBlockContainer) {
    containerLeftsWithBrace.push(repeatedBlockContainer.x - (repeatedBlockContainer.numLayers > 1 ? 68 : 0))
    containerRights.push(repeatedBlockContainer.x + repeatedBlockContainer.w)
    containerTops.push(repeatedBlockContainer.y)
    containerBots.push(repeatedBlockContainer.y + repeatedBlockContainer.h)
  }
  for (const sc of structuralContainers) {
    containerLeftsWithBrace.push(sc.x - (sc.repeatCount && sc.repeatCount > 1 ? 66 : 0))
    containerRights.push(sc.x + sc.w)
    containerTops.push(sc.y)
    containerBots.push(sc.y + sc.h)
  }

  const finalMinX = Math.min(contentMinX - 52, ...containerLeftsWithBrace) - 24
  const finalMaxX = Math.max(
    contentMaxX + 52,
    ...containerRights,
    ...residualRails.map(rr => rr.railX + 20),
    ...skipRails.map(sk => sk.railX + 34)
  ) + 24
  const finalMinY = Math.min(contentMinY - 46, ...containerTops.map(t => t - 26))
  const finalMaxY = Math.max(contentMaxY + 42, ...containerBots.map(b => b + 24))
  outerContainer.x = finalMinX
  outerContainer.y = finalMinY
  outerContainer.w = finalMaxX - finalMinX
  outerContainer.h = finalMaxY - finalMinY

  // External bottom input entry & top output exit arrows (matching SigLIP / LLMViz entry-exit grammar)
  const topAnchor = rowLayoutItems[0]?.topItems[0]
  const botRowAnchors = rowLayoutItems[rowLayoutItems.length - 1]?.bottomItems ?? []
  const externalIO: DiagramLayout['externalIO'] =
    topAnchor && botRowAnchors[0]
      ? {
          outputLabel: ir.outputLabel,
          outputSource: { cx: topAnchor.cx, topY: topAnchor.topY },
          inputLabel: ir.inputLabel,
          inputTargets: botRowAnchors.map(n => ({ cx: n.cx, bottomY: n.bottomY })),
        }
      : undefined

  // Clean architectural annotations mirroring LLMViz / SigLIP (ZERO generic Domain/Subfamily strings)
  const leftObstacleMinX = Math.min(
    outerContainer.x,
    ...(sidePills.length ? sidePills.map(s => s.x) : [outerContainer.x]),
    repeatedBlockContainer ? repeatedBlockContainer.x - 58 : outerContainer.x,
    ...structuralContainers.map(s => s.x - (s.repeatCount && s.repeatCount > 1 ? 58 : 0))
  )
  const calloutX = leftObstacleMinX - 40
  const midRowMeta = rowLayoutItems[Math.floor(rowLayoutItems.length / 2)]
  const midAnchor = midRowMeta?.items.find(n => !n.parent) ?? midRowMeta?.items[0]
  const botAnchor = botRowAnchors[0]
  const customRight = ir.customRightCallouts ?? []
  const customLeft = ir.customLeftCallouts ?? []

  if (topAnchor) {
    const rightC = customRight[0]
    const headDimStr =
      spec.attention?.num_heads && spec.attention?.head_dim
        ? `${spec.num_layers} layers · ${spec.attention.num_heads} heads`
        : `${ir.nodes.length} pipeline stages`
    const customMech = rightC?.detail || spec.customArch?.distinctiveMechanisms?.[0] || ir.nodes[Math.floor(ir.nodes.length / 2)]?.dimSummary || ''
    const cLines: [string, string][][] = rightC
      ? [
          [[rightC.title + ' ', 'accent']],
          ...wrapLines(rightC.detail, 28).map(l => [[l, '']] as [string, string][]),
        ]
      : [
          [[headDimStr + ' · ', ''], [spec.hidden_size ? `D=${spec.hidden_size}` : ir.subfamilyTitle.slice(0, 22), 'accent']],
          ...(customMech ? wrapLines(customMech, 30).map(l => [[l, 'accent']] as [string, string][]) : []),
        ]

    if (magnifiedInsets.length === 0) {
      callouts.push({
        x: outerContainer.x + outerContainer.w + 46,
        y: topAnchor.y + 8,
        align: 'start',
        lines: cLines,
        targetX: topAnchor.rightX + 4,
        targetY: topAnchor.y + Math.min(26, topAnchor.height / 2),
      })
    } else {
      callouts.push({
        x: calloutX,
        y: topAnchor.y + 8,
        align: 'end',
        lines: cLines,
        targetX: topAnchor.leftX - 4,
        targetY: topAnchor.y + Math.min(26, topAnchor.height / 2),
      })
    }
  }
  if (midAnchor && midAnchor.id !== topAnchor?.id && midAnchor.id !== botAnchor?.id) {
    const midCustom = customRight[1]
    const paramStr =
      spec.total_params && spec.total_params > 0
        ? fmtShortParams(spec.total_params) || String(spec.total_params)
        : null
    const shapeWrapped = wrapLines(midAnchor.shape_str || ir.subfamilyTitle, 28)
    const cLines: [string, string][][] = midCustom
      ? [
          [[midCustom.title, 'accent']],
          ...wrapLines(midCustom.detail, 28).map(l => [[l, '']] as [string, string][]),
        ]
      : [
          ...(paramStr ? [[[paramStr + ' ', 'accent'], ['parameters', '']] as [string, string][]] : []),
          [[shapeWrapped[0], 'accent']],
        ]
    callouts.push({
      x: magnifiedInsets.length === 0 ? outerContainer.x + outerContainer.w + 46 : calloutX,
      y: midAnchor.y + 12,
      align: magnifiedInsets.length === 0 ? 'start' : 'end',
      lines: cLines,
      targetX: magnifiedInsets.length === 0 ? midAnchor.rightX + 4 : midAnchor.leftX - 4,
      targetY: midAnchor.y + Math.min(34, midAnchor.height / 2),
    })
  }
  if (botAnchor && botAnchor.id !== topAnchor?.id) {
    const botCustom = customLeft[0] || customLeft[1]
    const totalMatchedTensors = rootNodes.reduce((acc, n) => acc + (n.tensors?.length ?? 0), 0)
    const cLines: [string, string][][] = botCustom
      ? [
          [[botCustom.title, 'accent']],
          ...wrapLines(botCustom.detail, 28).map(l => [[l, '']] as [string, string][]),
        ]
      : [
          ...wrapLines(ir.inputLabel, 28).map(l => [[l, 'accent']] as [string, string][]),
          ...(totalMatchedTensors > 0
            ? [[[`${totalMatchedTensors} verified tensors`, '']] as [string, string][]]
            : []),
        ]
    callouts.push({
      x: calloutX,
      y: botAnchor.y + 10,
      align: 'end',
      lines: cLines,
      targetX: botAnchor.leftX - 4,
      targetY: botAnchor.y + Math.min(32, botAnchor.height / 2),
    })
  }

  // Ensure left-aligned callouts never clip past x = 24
  const estCalloutLeft = callouts.reduce((minX, c) => {
    const maxLen = Math.max(1, ...c.lines.map(r => r.map(([t]) => t).join('').length))
    return Math.min(minX, c.align === 'end' ? c.x - maxLen * 10.5 : c.x)
  }, outerContainer.x)
  const shiftX = Math.max(0, Math.round(32 - estCalloutLeft))
  if (shiftX > 0) {
    for (const n of rootNodes) {
      n.x += shiftX
      n.cx += shiftX
      n.leftX += shiftX
      n.rightX += shiftX
    }
    outerContainer.x += shiftX
    if (repeatedBlockContainer) repeatedBlockContainer.x += shiftX
    for (const sc of structuralContainers) sc.x += shiftX
    for (const rr of residualRails) {
      rr.startCx += shiftX
      rr.railX += shiftX
      rr.endCx += shiftX
    }
    for (const sk of skipRails) {
      sk.fromX += shiftX
      sk.railX += shiftX
      sk.toX += shiftX
    }
    for (const ra of residualAddNodes) ra.cx += shiftX
    for (const sp of sidePills) {
      sp.x += shiftX
      sp.targetX += shiftX
    }
    for (const se of spineEdges) {
      se.fromX += shiftX
      se.toX += shiftX
    }
    for (const ins of magnifiedInsets) {
      ins.x += shiftX
      ins.sourceX += shiftX
      for (const ch of ins.children) {
        ch.x += shiftX
        ch.cx += shiftX
        ch.leftX += shiftX
        ch.rightX += shiftX
      }
      for (const ie of ins.edges) {
        ie.fromX += shiftX
        ie.toX += shiftX
      }
    }
    for (const c of callouts) {
      c.x += shiftX
      c.targetX += shiftX
    }
    if (externalIO) {
      externalIO.outputSource.cx += shiftX
      for (const tgt of externalIO.inputTargets) tgt.cx += shiftX
    }
  }

  const estCalloutRight = callouts.reduce((maxR, c) => {
    if (c.align === 'end') return maxR
    const maxLen = Math.max(1, ...c.lines.map(r => r.map(([t]) => t).join('').length))
    return Math.max(maxR, c.x + maxLen * 10.5)
  }, 0)
  const insetRight = magnifiedInsets.length > 0
    ? insetX + shiftX + insetW + 60
    : Math.max(outerContainer.x + outerContainer.w + 100, maxContentRight + shiftX + 140, estCalloutRight + 40)
  const totalWidth = Math.max(1120, insetRight)
  const totalHeight = Math.max(700, outerContainer.y + outerContainer.h + 110, y + 96, nextInsetY + 60)

  return {
    width: totalWidth,
    height: totalHeight,
    viewBox: `0 0 ${totalWidth} ${totalHeight}`,
    modality: spec.modality,
    rootNodes,
    allNodes,
    residualRails,
    skipRails: skipRails.length > 0 ? skipRails : undefined,
    residualAddNodes,
    sidePills,
    externalIO,
    spineEdges,
    magnifiedInsets,
    callouts,
    outerContainer,
    repeatedBlockContainer,
    structuralContainers: structuralContainers.length > 0 ? structuralContainers : undefined,
  }
}

function insetKindForNode(node: SemanticNode): MagnifiedInset['kind'] {
  if (node.kind === 'cross_attention') return 'cross_attention'
  if (node.kind === 'moe' || node.details?.componentKind === 'moe_router') return 'moe'
  if (node.kind === 'projector') return 'projector'
  if (node.kind === 'attention') return 'attention'
  return 'ffn'
}

function buildPreviewMatrixForKind(kind: PreviewMatrixKind): FlowAttentionMatrix {
  const size = 6
  const labels = Array.from({ length: size }, (_, i) => `s${i}`)
  const mask: FlowAttentionMatrix['mask'] =
    kind === 'causal'
      ? 'causal'
      : kind === 'sliding_window'
        ? 'sliding_window'
        : kind === 'windowed_vision'
          ? 'windowed'
          : kind === 'prefix_bidirectional'
            ? 'prefix_bidirectional'
            : kind === 'cross_attention'
              ? 'cross_attention'
              : 'bidirectional'

  const weights = Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => {
      if (mask === 'causal' && c > r) return 0
      if (mask === 'sliding_window' && (c > r || r - c > 2)) return 0
      if (mask === 'windowed' && Math.floor(r / 3) !== Math.floor(c / 3)) return 0
      const dist = Math.abs(r - c)
      return Number(Math.max(0.05, 0.9 - dist * 0.16).toFixed(3))
    })
  )

  return {
    size,
    mask,
    weights,
    rowLabels: labels,
    colLabels: labels.map((_, i) => (kind === 'cross_attention' ? `e${i}` : `s${i}`)),
  }
}

function roleForOp(opKind: ConcreteTopologyNode['opKind']): FlowStageRole {
  switch (opKind) {
    case 'io':
      return 'input'
    case 'embed':
      return 'tokenizer'
    case 'conv':
    case 'renderer':
      return 'vision'
    case 'projector':
    case 'moe':
    case 'sampler':
      return 'adapter'
    case 'head':
      return 'output'
    case 'pool':
    case 'memory':
      return 'aggregate'
    default:
      return 'activation'
  }
}

export function collectStructuralTensors(spec: ArchSpec, explicitTensors: TensorInfo[] = []): TensorRef[] {
  if (explicitTensors.length > 0) return explicitTensors.map(toTensorRef)
  if (!spec.structural?.root) return []
  const out: TensorRef[] = []
  const seen = new Set<string>()
  const walk = (n: StructuralModuleNode) => {
    for (const t of n.tensors ?? []) {
      if (!seen.has(t.name)) {
        seen.add(t.name)
        out.push(t)
      }
    }
    for (const c of n.children ?? []) walk(c)
  }
  walk(spec.structural.root)
  return out
}

export function buildComposableFlowTimeline(spec: ArchSpec, preset: DetailPreset = 3): FlowStage[] {
  const ir = spec.subfamilyGraph!
  const stages: FlowStage[] = []

  for (let i = 0; i < ir.nodes.length; i++) {
    const node = ir.nodes[i]
    const prevEdges = ir.edges.filter(e => e.to === node.id).map(e => e.from)
    const nextEdges = ir.edges.filter(e => e.from === node.id).map(e => e.to)
    const fallbackPrev = prevEdges.length ? prevEdges : (i > 0 ? [ir.nodes[i - 1].id] : [])
    const fallbackNext = nextEdges.length ? nextEdges : (i < ir.nodes.length - 1 ? [ir.nodes[i + 1].id] : [])
    const expanded = expandComposableNodeSteps(node, ir, spec, { prevIds: fallbackPrev, nextIds: fallbackNext }, i, ir.nodes.length)

    if (preset === 1) {
      const first = expanded[0]
      const kind = inferComponentKind(node, ir)
      stages.push({
        id: `flow_${node.id}`,
        title: node.label,
        subtitle: `${node.badge} · ${node.summary}`,
        formula: node.formula,
        role: roleForOp(node.opKind),
        animationKind: first?.animationKind ?? 'norm',
        targetNodeIds: [node.id],
        edgeFlowFromIds: fallbackPrev,
        edgeFlowToIds: fallbackNext,
        tensorShape: node.shapeStr,
        attentionMatrix:
          node.opKind === 'attention' || node.opKind === 'cross_attention' || node.opKind === 'graph_mp'
            ? buildPreviewMatrixForKind(node.previewKind)
            : undefined,
        minPreset: 1,
        dwell: node.repeatCount > 1 ? Math.min(4, 1 + node.repeatCount * 0.12) : 1.3,
        layerRange: node.repeatCount > 1 ? [0, node.repeatCount - 1] : undefined,
        richMeta: {
          chapter: `${ir.domainLabel} · Stage ${i + 1}/${ir.nodes.length}`,
          headline: node.label,
          body: [node.summary, first?.richMeta.body[1] ?? `Tensor shape ${node.shapeStr} feeding downstream stages.`],
          legend: first?.richMeta.legend ?? [{ role: 'weight', text: `${node.badge} weights and parameters.` }],
          analogy: first?.richMeta.analogy,
          visualKind: first?.richMeta.visualKind,
          componentKind: kind,
          repeatCount: node.repeatCount,
          tensorPatterns: node.tensorPatterns,
          flopsEstimate: first?.richMeta.flopsEstimate ?? null,
        },
      })
      continue
    }

    expanded.forEach((step, sIdx) => {
      const targetModId = sIdx < node.subModules.length ? `${node.id}__mod_${sIdx}` : null
      const prevStepId = sIdx === 0 ? fallbackPrev : [expanded[sIdx - 1].id]
      const nextStepId = sIdx === expanded.length - 1 ? fallbackNext : [expanded[sIdx + 1].id]
      stages.push({
        id: step.id,
        title: step.title,
        subtitle: step.subtitle,
        formula: step.formula,
        role: step.role,
        animationKind: step.animationKind,
        targetNodeIds: targetModId ? [node.id, targetModId] : [node.id],
        edgeFlowFromIds: prevStepId,
        edgeFlowToIds: nextStepId,
        tensorShape: step.tensorShape,
        attentionMatrix:
          step.animationKind === 'softmax'
            ? buildPreviewMatrixForKind(step.previewKind ?? node.previewKind)
            : undefined,
        minPreset: 2,
        dwell: step.dwell,
        layerRange: step.layerRange,
        richMeta: step.richMeta,
      })
    })
  }

  return stages
}

export function buildComposableWalkthroughSteps(spec: ArchSpec, explicitTensors: TensorInfo[] = []): WalkthroughStep[] {
  const ir = spec.subfamilyGraph!
  const tensors = collectStructuralTensors(spec, explicitTensors)
  const steps: WalkthroughStep[] = []
  let prevShape = ir.inputLabel

  for (let i = 0; i < ir.nodes.length; i++) {
    const node = ir.nodes[i]
    const prevEdges = ir.edges.filter(e => e.to === node.id).map(e => e.from)
    const nextEdges = ir.edges.filter(e => e.from === node.id).map(e => e.to)
    const expanded = expandComposableNodeSteps(node, ir, spec, { prevIds: prevEdges, nextIds: nextEdges }, i, ir.nodes.length)

    for (const step of expanded) {
      const pats = step.richMeta.tensorPatterns ?? node.tensorPatterns
      const matched = pats.length
        ? tensors.filter(t => pats.some(pat => {
            try { return new RegExp(pat, 'i').test(t.name) } catch { return t.name.toLowerCase().includes(pat.toLowerCase()) }
          }))
        : []
      const matrix = buildPreviewMatrixForKind(step.previewKind ?? node.previewKind)
      steps.push({
        id: step.id,
        phase: step.richMeta.chapter,
        title: step.title,
        nodeId: node.id,
        component:
          node.opKind === 'io'
            ? 'io'
            : node.opKind === 'conv' || node.opKind === 'renderer'
              ? 'vision'
              : node.opKind === 'projector'
                ? 'projector'
                : node.opKind === 'head'
                  ? 'head'
                  : 'text',
        summary: step.richMeta.body.join(' '),
        formula: step.formula,
        inputShape: prevShape,
        outputShape: step.tensorShape,
        pills: [
          { label: node.badge, role: 'dim' },
          { label: ir.subfamilyId, role: 'aggregate' },
          ...node.subModules.slice(0, 2).map(m => ({ label: m, role: 'weights' as const })),
        ],
        tensors: matched.slice(0, 8).map(t => ({
          name: t.name,
          shape: t.shape,
          dtype: t.dtype,
          numel: t.numel,
          verified: Boolean(t.shape),
        })),
        flopsPerToken: step.richMeta.flopsEstimate ?? null,
        kvCacheBytesPerToken: null,
        maskMode: node.opKind === 'attention' ? 'bidirectional' : undefined,
        previewMatrix: {
          name: `${step.title} Slice`,
          values: matrix.weights,
          rowLabels: matrix.rowLabels,
          columnLabels: matrix.colLabels,
          formula: step.formula,
        },
      })
      prevShape = step.tensorShape
    }
  }

  return steps
}
