/**
 * Domain-Authentic 3D Tensor Assemblies (Layers 1 & 2 of the Pluggable Architecture Engine).
 * Instead of emitting a single generic box per stage, each Atlas3DArchetype builds genuine multi-matrix
 * 3D tensor components (Norm/AdaLN bars, W_Q/W_K/W_V matrices, Q.K^T Softmax scores, SwiGLU FFN,
 * MoE routed experts, Conv3d VAE pyramids, RVQ codebook stacks, Triplane orthogonal slabs) matching
 * the visual fidelity of the native LLM / SigLIP / Qwen4 Tensor Atlas.
 */
import type { ArchSpec } from '../../../../engine/spec'
import type { Atlas3DArchetype, ConcreteTopologyNode, SubfamilyEngineIR } from '../../../../engine/domains/types'
import {
  ACT_COLOR,
  AGG_COLOR,
  AtlasBuilder,
  GAP_X,
  MASK,
  WEIGHT_COLOR,
  featLen,
  fmtNum,
  seqLen,
  type AtlasBlock,
  type FlowPair,
} from '../core'

const ADAPTER_COLOR = '#a22e66'
const VISION_COLOR = '#6337b3'

export interface StageAssemblyContext {
  b: AtlasBuilder
  archetype: Atlas3DArchetype
  node: ConcreteTopologyNode
  ir: SubfamilyEngineIR
  spec: ArchSpec
  xc: number
  topY: number
  seqCols: number
  prevOut: AtlasBlock | null
  stageId: string
  detailed: boolean
  isDeep: boolean
  nodeIdx: number
  totalNodes: number
}

export interface StageAssemblyResult {
  entryBlock: AtlasBlock
  exitBlock: AtlasBlock
  heroBlock: AtlasBlock
  blockIds: string[]
  focusIds: string[]
  stepBindings: FlowPair[]
  subAnchors: AtlasBlock[]
  stackPairs: FlowPair[]
  stackFocusIds: string[]
  bottomY: number
}

export function resolveAtlasArchetype(node: ConcreteTopologyNode, ir: SubfamilyEngineIR): Atlas3DArchetype {
  if (node.atlasArchetype) return node.atlasArchetype
  const ck = node.componentKind
  if (ck === 'dit_block') return 'dit_adaln'
  if (ck === 'unet_down' || ck === 'unet_up' || ck === 'unet_bottleneck') return 'unet_pyramid'
  if (ck === 'vae_encoder' || ck === 'vae_decoder') return 'vae_causal_3d'
  if (ck === 'moe_router' || node.opKind === 'moe') return 'moe_router'
  if (ck === 'ssm_scan') return 'ssm_scan'
  if (ck === 'linear_rnn' || node.opKind === 'rnn') return 'linear_deltanet'
  if (ck === 'rvq_codebook') return 'rvq_codec'
  if (ck === 'vocoder_synth') return 'flow_tts'
  if (ck === 'audio_frontend') return 'mel_conformer'
  if (ck === 'cross_attention' || node.opKind === 'cross_attention') return 'cross_attn_cond'
  if (ck === 'clip_text_encoder' || ck === 'timestep_schedule') return 'prompt_enc'
  if (ck === 'spatial_3d' || (ir.domainFamily === 'spatial_3d' && node.opKind !== 'io')) return 'point_triplane'
  if (ck === 'scientific_field' || node.opKind === 'spectral') return 'fno_spectral'
  if (ck === 'action_policy' || ck === 'world_dynamics') return 'vla_action'
  if (ir.domainFamily === 'bio_omics' && node.opKind !== 'io' && node.opKind !== 'head') return 'pairformer'
  if (ir.domainFamily === 'vision' && node.opKind !== 'io' && node.opKind !== 'head') return 'vision_vit'
  if (ir.domainFamily === 'video' && node.opKind === 'conv') return 'vae_causal_3d'
  if (node.opKind === 'attention') return 'transformer_gqa'
  return 'vision_vit'
}

export function buildStageTensorAssembly(ctx: StageAssemblyContext): StageAssemblyResult {
  const { b, archetype, node, ir, spec, xc, topY, seqCols, prevOut, stageId } = ctx
  const WT = Math.max(9.5, seqLen(seqCols) * 0.72)
  const H = Math.max(256, spec.hidden_size || 768)
  const fH = Math.max(6.2, featLen(H) * 0.78)
  const fI = Math.min(18, Math.max(fH + 2.4, featLen(spec.intermediate_size || H * 4) * 0.65))
  const wRight = xc - WT / 2 - GAP_X
  const actLeft = xc - WT / 2
  const maskFor =
    node.previewKind === 'causal'
      ? MASK.causal
      : node.previewKind === 'cross_attention'
        ? MASK.cross
        : MASK.none

  const ids: string[] = []
  const focusIds: string[] = []
  const pairs: FlowPair[] = []
  const subAnchors: AtlasBlock[] = []
  const stackPairs: FlowPair[] = []
  const stackFocus: string[] = []
  const track = (blk: AtlasBlock, focus = true): AtlasBlock => {
    ids.push(blk.id)
    if (focus) focusIds.push(blk.id)
    return blk
  }

  let y = topY
  let entryBlock: AtlasBlock
  let exitBlock: AtlasBlock
  let heroBlock: AtlasBlock

  // Helper to attach optional Z-depth repeated layer ghosts
  const appendDepthGhostStack = (anchor: AtlasBlock, operator: AtlasBlock, count: number) => {
    const shown = Math.min(5, Math.max(0, count - 1))
    let prevGhostId = anchor.id
    for (let g = 1; g <= shown; g++) {
      const gb = track(
        b.mk({
          id: `${node.id}__layer_${g}`,
          name: `${node.label} (Layer ${g + 1}/${node.repeatCount})`,
          desc: `Repeated stack block ${g + 1} of ${node.repeatCount} sharing topology of ${node.label}.`,
          role: anchor.role,
          xc: anchor.x,
          top: anchor.y + anchor.dy / 2,
          z: -g * 2.1,
          w: anchor.dx * 0.96,
          h: anchor.dy * 0.92,
          d: Math.max(1.1, anchor.dz * 0.85),
          cells: [seqCols, 64, 1],
          shape: node.shapeStr,
          tokenAxis: 'x',
          layer: g,
          meta: `Block ${g + 1}/${node.repeatCount}`,
          stream: anchor.stream,
          ghost: true,
          label: null,
        })
      )
      stackFocus.push(gb.id)
      stackPairs.push({ dst: gb.id, a: prevGhostId, b: operator.id })
      prevGhostId = gb.id
    }
  }

  if (node.opKind === 'io' || node.opKind === 'head' || node.opKind === 'pool') {
    const isOut = node.opKind === 'head' || node.opKind === 'pool'
    const main = track(
      b.mk({
        id: node.id,
        name: node.label,
        desc: `${node.summary} (${node.formula})`,
        role: node.opKind === 'io' ? 'io' : 'agg',
        xc,
        top: y,
        w: WT * 1.12,
        h: 4.8,
        d: 2.2,
        cells: [seqCols, 64, 1],
        shape: node.shapeStr,
        dimX: node.dimSummary,
        dimY: node.badge,
        tokenAxis: 'x',
        stream: ir.domainFamily === 'vision' || ir.domainFamily === 'video' ? 'vision' : 'text',
        meta: node.badge,
        label: node.label,
      })
    )
    const proj = track(
      b.mk({
        id: `${node.id}__proj`,
        name: isOut ? 'Output Projection Matrix' : 'Input Stem Weights',
        desc: `${node.subModules[0] || node.label} learned weights mapping representations.`,
        role: isOut ? 'weight' : ir.domainFamily === 'vision' || ir.domainFamily === 'video' ? 'vision' : 'weight',
        right: wRight,
        top: y,
        w: fH,
        h: 4.8,
        d: 1.8,
        cells: [H, 64, 1],
        shape: node.shapeStr,
        dimX: 'weights',
        dimY: node.badge,
        stream: 'text',
        label: node.subModules[0] || node.badge,
        labelSize: 0.65,
      })
    )
    b.arrow(`arr_${node.id}_io`, [proj.x + proj.dx / 2, proj.y], [actLeft - 0.3, main.y], WEIGHT_COLOR, [stageId], 0.9)
    pairs.push({ dst: main.id, a: prevOut?.id ?? main.id, b: proj.id })
    subAnchors.push(main, proj)
    entryBlock = main
    exitBlock = main
    heroBlock = main
    y -= 5.6
  } else if (
    archetype === 'dit_adaln' ||
    archetype === 'vision_vit' ||
    archetype === 'transformer_gqa' ||
    archetype === 'transformer_mla' ||
    archetype === 'cross_attn_cond' ||
    archetype === 'mel_conformer'
  ) {
    const isDit = archetype === 'dit_adaln'
    const isCross = archetype === 'cross_attn_cond'
    const stream = isDit || archetype === 'vision_vit' ? 'vision' : 'text'

    // 1. Pre-Norm + AdaLN-Zero shift/scale modulation
    const normBar = track(
      b.mk({
        id: `${node.id}__norm`,
        name: isDit ? 'AdaLN-Zero (gamma, beta, alpha)' : 'Pre-LayerNorm / RMSNorm',
        desc: isDit
          ? 'Timestep t_emb predicts 6 modulation scalars (shift, scale, gate) per DiT layer.'
          : `Per-token normalization across width D=${fmtNum(H)}.`,
        role: isDit ? 'adapter' : 'agg',
        xc,
        top: y,
        w: WT,
        h: 1.5,
        d: 1.6,
        cells: [seqCols, 2, 1],
        shape: node.shapeStr,
        dimX: isDit ? 'AdaLN(t)' : 'RMS / mu, sigma',
        stream,
        label: isDit ? 'AdaLN(t)' : 'Norm',
        labelSize: 0.65,
      })
    )
    y -= 3.2

    // 2. Q / K / V projection weight matrices (left) -> Q, K, V activation slabs (center)
    const rowH = 2.6
    const wq = track(
      b.mk({
        id: `${node.id}__wq`,
        name: 'W_Q',
        desc: `Query projection weight matrix for ${node.label}.`,
        role: 'weight',
        right: wRight,
        top: y,
        w: fH,
        h: rowH,
        d: 1.4,
        cells: [H, 64, 1],
        shape: `[${fmtNum(H)}, D_h]`,
        stream,
        label: 'W_Q',
        labelSize: 0.68,
      })
    )
    const qBlk = track(
      b.mk({
        id: node.id,
        name: `${node.label} (Queries Q)`,
        desc: `${node.summary} Formula: ${node.formula}`,
        role: 'act',
        xc,
        top: y,
        w: WT,
        h: rowH,
        d: 1.8,
        cells: [seqCols, 64, 1],
        shape: node.shapeStr,
        dimX: node.dimSummary,
        dimY: `${node.headCount ?? spec.attention?.num_heads ?? 16} heads`,
        tokenAxis: 'x',
        stream,
        meta: node.badge,
        label: 'Q (queries)',
        labelSize: 0.68,
      })
    )
    const wk = track(
      b.mk({
        id: `${node.id}__wk`,
        name: isCross ? 'W_K (cond)' : 'W_K',
        desc: `Key projection matrix${isCross ? ' reading conditioning stream' : ''}.`,
        role: isCross ? 'adapter' : 'weight',
        right: wRight,
        top: y - (rowH + 1.1),
        w: fH,
        h: rowH,
        d: 1.4,
        cells: [H, 64, 1],
        shape: `[${fmtNum(H)}, D_kv]`,
        stream,
        label: 'W_K',
        labelSize: 0.68,
      })
    )
    const kBlk = track(
      b.mk({
        id: `${node.id}__k`,
        name: 'K (keys)',
        desc: 'Key tensor used for scaled dot-product similarity matching.',
        role: 'act',
        xc,
        top: y - (rowH + 1.1),
        w: WT,
        h: rowH,
        d: 1.8,
        cells: [seqCols, 64, 1],
        shape: node.shapeStr,
        tokenAxis: 'x',
        stream,
        label: 'K',
        labelSize: 0.68,
      })
    )
    const wv = track(
      b.mk({
        id: `${node.id}__wv`,
        name: isCross ? 'W_V (cond)' : 'W_V',
        desc: `Value projection matrix${isCross ? ' carrying prompt/image context' : ''}.`,
        role: isCross ? 'adapter' : 'weight',
        right: wRight,
        top: y - 2 * (rowH + 1.1),
        w: fH,
        h: rowH,
        d: 1.4,
        cells: [H, 64, 1],
        shape: `[${fmtNum(H)}, D_kv]`,
        stream,
        label: 'W_V',
        labelSize: 0.68,
      })
    )
    const vBlk = track(
      b.mk({
        id: `${node.id}__v`,
        name: 'V (values)',
        desc: 'Value tensor mixed according to normalized attention weights.',
        role: 'act',
        xc,
        top: y - 2 * (rowH + 1.1),
        w: WT,
        h: rowH,
        d: 1.8,
        cells: [seqCols, 64, 1],
        shape: node.shapeStr,
        tokenAxis: 'x',
        stream,
        label: 'V',
        labelSize: 0.68,
      })
    )

    // 3. Attention Q.K^T Softmax scores matrix + W_O projection
    const yAtt = y - 3 * (rowH + 1.1) - 1.2
    const scores = track(
      b.mk({
        id: `${node.id}__scores`,
        name: archetype === 'mel_conformer' ? 'RelPos Attn Scores' : isCross ? 'Cross-Attn Softmax' : 'Softmax(Q.K^T / sqrt(d))',
        desc: `Attention probability map mixing tokens with ${node.headCount ?? spec.attention?.num_heads ?? 16} heads.`,
        role: 'agg',
        xc,
        top: yAtt,
        w: WT,
        h: Math.min(WT * 0.72, 6.2),
        d: 1.6,
        cells: [seqCols, seqCols, 1],
        shape: `[${seqCols}, ${seqCols}]`,
        mask: maskFor,
        tokenAxis: 'x',
        stream,
        label: isCross ? 'X-Attn Probs' : 'Q.K^T Softmax',
        labelSize: 0.68,
      })
    )

    // 4. Gate / Up / Down FFN slab directly below Softmax
    const yFfn = yAtt - Math.min(WT * 0.72, 6.2) - 2.0
    const wGate = track(
      b.mk({
        id: `${node.id}__wgate`,
        name: 'W_gate / W_up',
        desc: `Feed-forward expansion (${fmtNum(H)} -> ${fmtNum(spec.intermediate_size || H * 4)}).`,
        role: 'weight',
        right: wRight,
        top: yFfn,
        w: fI * 0.78,
        h: 3.0,
        d: 1.5,
        cells: [H, 128, 1],
        shape: `[${fmtNum(H)}, I]`,
        stream,
        label: 'W_gate/up',
        labelSize: 0.66,
      })
    )
    const ffnAct = track(
      b.mk({
        id: `${node.id}__ffn`,
        name: 'SwiGLU / Output H_out',
        desc: `${node.subModules.slice(-1)[0] || 'Feed-forward output projection and residual add'} back to residual stream.`,
        role: 'act',
        xc,
        top: yFfn,
        w: WT,
        h: 3.2,
        d: 1.9,
        cells: [seqCols, 64, 1],
        shape: node.shapeStr,
        tokenAxis: 'x',
        stream,
        label: 'FFN Out + Res',
        labelSize: 0.68,
      })
    )

    b.arrow(`arr_${node.id}_nq`, [normBar.x, normBar.y - normBar.dy / 2], [qBlk.x, qBlk.y + qBlk.dy / 2], AGG_COLOR, [stageId], 0.85)
    b.arrow(`arr_${node.id}_wq`, [wq.x + wq.dx / 2, wq.y], [qBlk.x - qBlk.dx / 2, qBlk.y], WEIGHT_COLOR, [stageId], 0.8)
    b.arrow(`arr_${node.id}_wk`, [wk.x + wk.dx / 2, wk.y], [kBlk.x - kBlk.dx / 2, kBlk.y], isCross ? ADAPTER_COLOR : WEIGHT_COLOR, [stageId], 0.8)
    b.arrow(`arr_${node.id}_wv`, [wv.x + wv.dx / 2, wv.y], [vBlk.x - vBlk.dx / 2, vBlk.y], isCross ? ADAPTER_COLOR : WEIGHT_COLOR, [stageId], 0.8)
    b.arrow(`arr_${node.id}_sc`, [vBlk.x, vBlk.y - vBlk.dy / 2], [scores.x, scores.y + scores.dy / 2], ACT_COLOR, [stageId], 0.85)
    b.arrow(`arr_${node.id}_wg`, [wGate.x + wGate.dx / 2, wGate.y], [ffnAct.x - ffnAct.dx / 2, ffnAct.y], WEIGHT_COLOR, [stageId], 0.8)
    b.arrow(`arr_${node.id}_out`, [scores.x, scores.y - scores.dy / 2], [ffnAct.x, ffnAct.y + ffnAct.dy / 2], ACT_COLOR, [stageId], 0.85)

    pairs.push(
      { dst: normBar.id, a: prevOut?.id ?? normBar.id, b: normBar.id },
      { dst: qBlk.id, a: normBar.id, b: wq.id },
      { dst: kBlk.id, a: normBar.id, b: wk.id },
      { dst: vBlk.id, a: normBar.id, b: wv.id },
      { dst: scores.id, a: qBlk.id, b: kBlk.id },
      { dst: ffnAct.id, a: scores.id, b: wGate.id }
    )
    subAnchors.push(normBar, qBlk, scores, ffnAct)
    entryBlock = normBar
    heroBlock = qBlk
    exitBlock = ffnAct
    appendDepthGhostStack(qBlk, wq, node.repeatCount)
    y = yFfn - 4.0
  } else if (archetype === 'unet_pyramid' || archetype === 'vae_causal_3d') {
    const isUp = node.componentKind === 'unet_up' || node.componentKind === 'vae_decoder'
    const tiers = 3
    const scales = isUp ? [0.65, 0.85, 1.08] : [1.08, 0.85, 0.65]
    let firstTier: AtlasBlock | null = null
    let prevTier: AtlasBlock | null = null
    let lastKernel: AtlasBlock | null = null

    for (let t = 0; t < tiers; t++) {
      const sc = scales[t]
      const convW = track(
        b.mk({
          id: `${node.id}__k${t}`,
          name: archetype === 'vae_causal_3d' ? `Causal Conv3d Stage ${t + 1}` : `ResNet 3x3 Kernel Stage ${t + 1}`,
          desc: `Spatial/spatiotemporal convolution filter pyramid level ${t + 1}.`,
          role: 'weight',
          right: wRight,
          top: y,
          w: fH * 0.86,
          h: 3.1,
          d: archetype === 'vae_causal_3d' ? 2.4 : 1.6,
          cells: [H, 32, 3],
          shape: `[C_out, C_in, 3, 3]`,
          stream: 'vision',
          label: `Conv Tier ${t + 1}`,
          labelSize: 0.64,
        })
      )
      const feat = track(
        b.mk({
          id: t === 1 ? node.id : `${node.id}__v${t}`,
          name: t === 1 ? node.label : `${node.label} Scale ${t + 1}`,
          desc: `${node.summary} Formula: ${node.formula}`,
          role: isUp ? 'act' : 'vision',
          xc,
          top: y,
          w: WT * sc * 1.15,
          h: 3.2,
          d: archetype === 'vae_causal_3d' ? 2.2 + t * 0.55 : 2.0,
          cells: [Math.max(4, Math.round(seqCols * sc)), 64, 3],
          shape: node.shapeStr,
          dimX: node.dimSummary,
          tokenAxis: 'x',
          stream: 'vision',
          meta: `Scale ${sc.toFixed(2)}x`,
          label: t === 1 ? node.label : `Level ${t + 1}`,
          labelSize: 0.66,
        })
      )
      b.arrow(`arr_${node.id}_c${t}`, [convW.x + convW.dx / 2, convW.y], [feat.x - feat.dx / 2, feat.y], VISION_COLOR, [stageId], 0.8)
      if (prevTier) {
        b.arrow(`arr_${node.id}_p${t}`, [prevTier.x, prevTier.y - prevTier.dy / 2], [feat.x, feat.y + feat.dy / 2], ACT_COLOR, [stageId], 0.85)
      }
      pairs.push({ dst: feat.id, a: prevTier?.id ?? prevOut?.id ?? feat.id, b: convW.id })
      subAnchors.push(feat)
      if (!firstTier) firstTier = feat
      prevTier = feat
      lastKernel = convW
      y -= 4.7
    }

    // Add KL Gaussian diagonal / bottleneck norm strip for VAE or mid-block
    const klBar = track(
      b.mk({
        id: `${node.id}__latent`,
        name: archetype === 'vae_causal_3d' ? 'Latent z ~ N(mu, sigma^2)' : 'Skip + GroupNorm Output',
        desc: archetype === 'vae_causal_3d'
          ? 'Reparameterized continuous latent distribution z = mu + sigma * eps.'
          : 'GroupNorm + SiLU activation handed across skip & pyramid levels.',
        role: 'agg',
        xc,
        top: y,
        w: WT * 0.88,
        h: 1.9,
        d: 1.6,
        cells: [seqCols, 16, 1],
        shape: node.shapeStr,
        stream: 'vision',
        label: archetype === 'vae_causal_3d' ? 'z = mu + eps*sigma' : 'GN + Skip',
        labelSize: 0.64,
      })
    )
    if (prevTier) {
      b.arrow(`arr_${node.id}_kl`, [prevTier.x, prevTier.y - prevTier.dy / 2], [klBar.x, klBar.y + klBar.dy / 2], AGG_COLOR, [stageId], 0.85)
      pairs.push({ dst: klBar.id, a: prevTier.id, b: lastKernel?.id ?? prevTier.id })
    }
    entryBlock = firstTier!
    heroBlock = subAnchors[1] ?? firstTier!
    exitBlock = klBar
    if (node.repeatCount > 1 && lastKernel) appendDepthGhostStack(heroBlock, lastKernel, node.repeatCount)
    y -= 2.8
  } else if (archetype === 'moe_router') {
    const E = Math.min(6, node.matrixCount ?? spec.moe?.num_experts ?? 6)
    const router = track(
      b.mk({
        id: node.id,
        name: `${node.label} (Router Top-K)`,
        desc: `${node.summary} Formula: ${node.formula}`,
        role: 'adapter',
        xc,
        top: y,
        w: WT,
        h: 2.6,
        d: 1.8,
        cells: [seqCols, E, 1],
        shape: `[B, N, E]`,
        tokenAxis: 'x',
        stream: 'text',
        meta: node.badge,
        label: 'Router Gate',
        labelSize: 0.68,
      })
    )
    y -= 4.2
    let lastExp: AtlasBlock = router
    for (let e = 0; e < E; e++) {
      const active = e < 2
      const expBlk = track(
        b.mk({
          id: `${node.id}__exp_${e}`,
          name: `Expert FFN ${e + 1}${active ? ' (active)' : ' (routed standby)'}`,
          desc: `Sparse routed SwiGLU MLP expert ${e + 1}.`,
          role: active ? 'weight' : 'act',
          xc: active ? xc : xc - 4.0,
          top: y,
          z: -e * 2.0,
          w: fI * 0.72,
          h: 3.2,
          d: 1.4,
          cells: [H, 64, 1],
          shape: node.shapeStr,
          stream: 'text',
          ghost: !active,
          label: active ? `Expert ${e + 1}` : null,
          labelSize: 0.64,
        }),
        active
      )
      if (active) {
        b.arrow(`arr_${node.id}_e${e}`, [router.x, router.y - router.dy / 2], [expBlk.x, expBlk.y + expBlk.dy / 2], ADAPTER_COLOR, [stageId], 0.8)
        pairs.push({ dst: expBlk.id, a: router.id, b: router.id })
        subAnchors.push(expBlk)
        lastExp = expBlk
      }
    }
    entryBlock = router
    heroBlock = router
    exitBlock = lastExp
    y -= 4.2
  } else {
    // Rich multi-slab assembly for ssm_scan, linear_deltanet, rvq_codec, flow_tts, prompt_enc, point_triplane, fno_spectral, pairformer, vla_action
    const steps = node.subModules.length >= 2 ? node.subModules.slice(0, 3) : [node.label, 'Nonlinear Transform', 'Output Projection']
    const primaryRole =
      archetype === 'rvq_codec' || archetype === 'prompt_enc' || archetype === 'vla_action'
        ? 'adapter'
        : archetype === 'point_triplane' || archetype === 'fno_spectral'
          ? 'vision'
          : 'act'
    let firstBlk: AtlasBlock | null = null
    let prevBlk: AtlasBlock | null = null
    let mainHero: AtlasBlock | null = null

    for (let s = 0; s < steps.length; s++) {
      const subLbl = steps[s]
      const wBlk = track(
        b.mk({
          id: `${node.id}__w${s}`,
          name: `${subLbl} Weights`,
          desc: `Projection / filter kernel for ${subLbl}.`,
          role: s === 0 ? 'agg' : 'weight',
          right: wRight,
          top: y,
          w: fH * 0.82,
          h: 2.9,
          d: 1.5,
          cells: [H, 48, 1],
          shape: node.shapeStr,
          stream: 'text',
          label: `W_${s + 1}`,
          labelSize: 0.64,
        })
      )
      const actBlk = track(
        b.mk({
          id: s === 1 || (steps.length < 2 && s === 0) ? node.id : `${node.id}__s${s}`,
          name: s === 1 ? node.label : subLbl,
          desc: `${node.summary} Formula: ${node.formula}`,
          role: s === 1 ? primaryRole : 'act',
          xc,
          top: y,
          z: archetype === 'rvq_codec' ? -s * 1.4 : 0,
          w: WT * (1 - s * 0.05),
          h: 3.1,
          d: archetype === 'point_triplane' ? 2.8 : 1.9,
          cells: [seqCols, 64, 1],
          shape: node.shapeStr,
          dimX: subLbl,
          tokenAxis: 'x',
          stream: primaryRole === 'vision' ? 'vision' : 'text',
          meta: s === 1 ? node.badge : undefined,
          label: subLbl.length > 22 ? subLbl.slice(0, 20) + '..' : subLbl,
          labelSize: 0.66,
        })
      )
      b.arrow(`arr_${node.id}_sw${s}`, [wBlk.x + wBlk.dx / 2, wBlk.y], [actBlk.x - actBlk.dx / 2, actBlk.y], WEIGHT_COLOR, [stageId], 0.8)
      if (prevBlk) {
        b.arrow(`arr_${node.id}_sa${s}`, [prevBlk.x, prevBlk.y - prevBlk.dy / 2], [actBlk.x, actBlk.y + actBlk.dy / 2], ACT_COLOR, [stageId], 0.85)
      }
      pairs.push({ dst: actBlk.id, a: prevBlk?.id ?? prevOut?.id ?? actBlk.id, b: wBlk.id })
      subAnchors.push(actBlk)
      if (!firstBlk) firstBlk = actBlk
      if (actBlk.id === node.id) mainHero = actBlk
      prevBlk = actBlk
      y -= 4.4
    }
    entryBlock = firstBlk!
    heroBlock = mainHero ?? firstBlk!
    exitBlock = prevBlk!
    if (node.repeatCount > 1 && ids.length >= 2) {
      const firstOp = b.blockById.get(ids[0])
      if (firstOp) appendDepthGhostStack(heroBlock, firstOp, node.repeatCount)
    }
  }

  return {
    entryBlock,
    exitBlock,
    heroBlock,
    blockIds: ids,
    focusIds,
    stepBindings: pairs,
    subAnchors,
    stackPairs,
    stackFocusIds: stackFocus,
    bottomY: y,
  }
}
