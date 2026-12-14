/**
 * Legacy `ArchSpec` Storyboard, FlowTimeline, Walkthrough, and 3D Narration Adapter (`src/renderer/legacySpecStoryboard.ts`).
 *
 * Consolidates fallback narration for `config.json`-only / `Structural` / 3D Atlas test contracts
 * when a precompiled `StoryboardIR` is unavailable, replacing ~3,200 lines of duplicated logic
 * across the old `flowSimulation.ts`, `walkthroughSteps.ts`, and `scene3dNarration.ts`.
 */
import type { ArchSpec } from '../engine/spec'
import { deltaSteps } from '../engine/semantic/delta'
import { deltaAt, isLayerMoe, usesRope } from '../engine/specHelpers'
import type { DetailPreset, DiagramLayout, SemanticNode } from '../engine/semantic/types'
import { expandComposableNodeSteps } from './subfamilyLayout'
import {
  DEFAULT_FLOW_PROMPT,
  buildVisionPatches,
  findFlowStageIndexForNode,
  resolveEffectivePrompt,
  tokenizeEffectivePrompt,
  tokenizePrompt,
  type AtlasRole,
  type ExplainerMaskMode,
  type FlowAnimationKind,
  type FlowAttentionMatrix,
  type FlowMoeRouting,
  type FlowStage,
  type FlowTimelineOptions,
  type FlowToken,
  type ImagePreset,
  type StageNarration,
  type VisionPatchGrid,
  type WalkthroughStep,
  type WalkthroughTensorEvidence,
  type WalkthroughTokenPill,
} from '../core/explainer'

export {
  DEFAULT_FLOW_PROMPT,
  buildVisionPatches,
  findFlowStageIndexForNode,
  resolveEffectivePrompt,
  tokenizeEffectivePrompt,
  tokenizePrompt,
  type AtlasRole,
  type FlowAnimationKind,
  type FlowStage,
  type FlowTimelineOptions,
  type FlowToken,
  type ImagePreset,
  type StageNarration,
  type VisionPatchGrid,
  type WalkthroughStep,
}

function fmt(n: number | null | undefined, fallback = '?'): string {
  return typeof n === 'number' && Number.isFinite(n) && n > 0 ? n.toLocaleString('en-US') : fallback
}

function makeAttnMatrix(mask: FlowAttentionMatrix['mask'], seq: string[], windowSize = 3): FlowAttentionMatrix {
  const n = Math.max(2, Math.min(8, seq.length || 5))
  const labels = seq.length ? seq.slice(0, n) : Array.from({ length: n }, (_, i) => `t${i}`)
  const weights: number[][] = []
  for (let r = 0; r < n; r++) {
    const row: number[] = []
    let sum = 0
    for (let c = 0; c < n; c++) {
      let allowed = true
      if (mask === 'causal') allowed = c <= r
      else if (mask === 'sliding_window') allowed = c <= r && r - c <= windowSize
      else if (mask === 'windowed') allowed = Math.floor(r / 3) === Math.floor(c / 3)
      else if (mask === 'prefix_bidirectional') allowed = (r < 2 && c < 2) || c <= r
      const w = allowed ? Math.exp(-(Math.abs(r - c) * 0.45)) : 0
      row.push(w)
      sum += w
    }
    weights.push(row.map(v => (sum > 0 ? Number((v / sum).toFixed(3)) : 0)))
  }
  return { size: n, mask, weights, rowLabels: labels, colLabels: labels }
}

function collectNodes(node: SemanticNode | null | undefined): SemanticNode[] {
  if (!node) return []
  const out: SemanticNode[] = [node]
  for (const ch of node.children ?? []) out.push(...collectNodes(ch))
  return out
}

function evidenceFor(nodes: SemanticNode[], kinds: string[]): WalkthroughTensorEvidence[] {
  const kindSet = new Set(kinds)
  const seen = new Set<string>()
  const out: WalkthroughTensorEvidence[] = []
  for (const n of nodes) {
    if (!kindSet.has(n.kind)) continue
    for (const t of n.tensors ?? []) {
      if (seen.has(t.name)) continue
      seen.add(t.name)
      out.push({ name: t.name, shape: t.shape ?? null, dtype: t.dtype ?? null, numel: t.numel ?? null, verified: Boolean(t.shape) })
    }
  }
  return out.slice(0, 8)
}

function resolveLayerMask(spec: ArchSpec, layerIdx: number, vision = false): ExplainerMaskMode {
  if (vision || spec.modality === 'vision' || spec.modality === 'encoder_only') return 'bidirectional'
  const lt = spec.layer_types?.[layerIdx]
  if (lt === 'sliding_attention' || lt === 'local') return 'sliding_window'
  return 'causal'
}

export function buildFlowTimeline(
  spec: ArchSpec,
  tree: SemanticNode | null | undefined,
  _layout: DiagramLayout | null | undefined,
  options: FlowTimelineOptions
): FlowStage[] {
  const L = options.selectedLayer ?? 0
  const VL = options.selectedVisionLayer ?? 0
  const preset = options.preset ?? 3
  const tokens = tokenizeEffectivePrompt(options.prompt || DEFAULT_FLOW_PROMPT, spec)
  const tokLabels = tokens.map(t => t.text)
  const seq = Math.max(1, tokens.length)
  const H = spec.hidden_size || 0
  const grid = spec.vision ? buildVisionPatches(spec, options.imagePreset) : null

  if (spec.modality === 'structural' && spec.structural && tree?.id !== 'composable_root') {
    const comps = spec.structural.root.children.length > 0 ? spec.structural.root.children : [spec.structural.root]
    return comps.map((c, idx) => {
      const firstShape = c.tensors[0]?.shape
      return {
        id: `struct_comp_${idx}`,
        title: c.name,
        subtitle: `${c.opKind.toUpperCase()} · ${c.tensorCount} tensors`,
        formula: firstShape ? `W ∈ [${firstShape.join(', ')}]` : `${c.opKind}(x)`,
        role: idx === 0 ? 'input' : idx === comps.length - 1 ? 'output' : 'weights',
        animationKind: 'embed',
        targetNodeIds: [c.id],
        edgeFlowFromIds: idx > 0 ? [comps[idx - 1].id] : [],
        edgeFlowToIds: idx < comps.length - 1 ? [comps[idx + 1].id] : [],
        tensorShape: firstShape ? `[${firstShape.join(', ')}]` : '[...]',
        minPreset: 1,
        dwell: 2.0,
      }
    })
  }

  if (spec.subfamilyGraph && spec.subfamilyGraph.nodes.length > 0 && spec.modality === 'structural') {
    const ir = spec.subfamilyGraph
    const stages: FlowStage[] = []
    ir.nodes.forEach((node, idx) => {
      const expanded = expandComposableNodeSteps(node, ir, spec, { prevIds: [], nextIds: [] }, idx, ir.nodes.length)
      for (const s of expanded) {
        stages.push({
          id: s.id,
          title: s.title,
          subtitle: s.subtitle,
          formula: s.formula,
          role: s.role,
          animationKind: s.animationKind,
          targetNodeIds: [node.id],
          edgeFlowFromIds: [],
          edgeFlowToIds: [],
          tensorShape: s.tensorShape,
          minPreset: 2,
          dwell: s.dwell,
          layerRange: s.layerRange,
          richMeta: s.richMeta,
        })
      }
    })
    return stages
  }

  const stages: FlowStage[] = []
  const isPureVision = spec.modality === 'vision'
  const isVlm = spec.modality === 'vlm'
  const isEncDec = spec.modality === 'encoder_decoder'
  const isEncoderOnly = spec.modality === 'encoder_only'
  const add = (s: FlowStage) => stages.push(s)

  if (!isPureVision) {
    add({ id: 'input_tokens', title: 'Input Tokens', subtitle: `${seq} prompt tokens`, formula: 'prompt -> token strings', role: 'input', animationKind: 'tokens', targetNodeIds: ['input_tokens'], edgeFlowFromIds: [], edgeFlowToIds: ['tokenizer'], tensorShape: `[1, ${seq}]`, minPreset: 1 })
    add({ id: 'tokenizer', title: 'Tokenizer', subtitle: `${fmt(spec.vocab_size)} vocab IDs`, formula: 'BPE(text) -> ids ∈ [0, V)', role: 'tokenizer', animationKind: 'tokens', targetNodeIds: ['tokenizer'], edgeFlowFromIds: ['input_tokens'], edgeFlowToIds: ['embed_tokens'], tensorShape: `[1, ${seq}]`, minPreset: 2 })
    add({ id: 'embed_tokens', title: 'Token Embedding', subtitle: `W_E ∈ [${fmt(spec.vocab_size)}, ${fmt(H)}]`, formula: 'X_0 = W_E[ids]', role: 'weights', animationKind: 'embed', targetNodeIds: ['embed_tokens'], edgeFlowFromIds: ['tokenizer'], edgeFlowToIds: ['layer_0'], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 1 })
  }

  if (spec.vision && (isPureVision || isVlm || isEncDec)) {
    const visH = spec.vision.hidden_size || H
    const visHeads = spec.vision.attention?.num_heads ?? '?'
    const visLayers = spec.vision.num_layers ?? 12
    const pCount = grid?.totalVisionTokens ?? 196
    add({ id: 'image_input', title: 'Image Input', subtitle: `${grid?.imageHeight ?? 224}×${grid?.imageWidth ?? 224}×3`, formula: 'I ∈ R^{3 × H × W}', role: 'vision', animationKind: 'patchify', targetNodeIds: ['vision_input'], edgeFlowFromIds: [], edgeFlowToIds: ['vision_patch_embed'], tensorShape: `[1, 3, ${grid?.imageHeight ?? 224}, ${grid?.imageWidth ?? 224}]`, minPreset: 1 })
    add({ id: 'patch_embed', title: 'Patchify Conv', subtitle: `${pCount} patches -> ${fmt(visH)}d`, formula: 'P_0 = Conv2d(I, W_p) + pos', role: 'vision', animationKind: 'patchify', targetNodeIds: ['vision_patch_embed'], edgeFlowFromIds: ['vision_input'], edgeFlowToIds: ['vision_pos_embed'], tensorShape: `[${pCount}, ${fmt(visH)}]`, minPreset: 1 })
    if (spec.vision.has_cls_token || spec.vision.positional !== 'none') {
      add({ id: 'cls_pos_embed', title: 'Vision Pos & CLS Embed', subtitle: '2D spatial positions', formula: 'P_0 <- [CLS] + P_0 + E_pos', role: 'vision', animationKind: 'embed', targetNodeIds: ['vision_pos_embed'], edgeFlowFromIds: ['vision_patch_embed'], edgeFlowToIds: ['vision_norm_1'], tensorShape: `[${pCount}, ${fmt(visH)}]`, minPreset: 2 })
    }
    if (spec.vision.pre_norm) {
      add({ id: 'vision_pre_norm', title: 'Vision Pre-Norm', subtitle: 'Stem normalization', formula: 'Norm(P_0)', role: 'activation', animationKind: 'norm', targetNodeIds: ['vision_pre_norm'], edgeFlowFromIds: ['vision_pos_embed'], edgeFlowToIds: ['vision_norm_1'], tensorShape: `[${pCount}, ${fmt(visH)}]`, minPreset: 2 })
    }
    if (VL > 0) {
      add({ id: 'vision_layer_stack_before', title: `Vision Layers 0-${VL - 1}`, subtitle: `${VL} preceding vision blocks`, formula: `repeat x${VL}`, role: 'aggregate', animationKind: 'residual', targetNodeIds: ['vision_layers'], edgeFlowFromIds: [], edgeFlowToIds: [`vision_layer_${VL}_norm1`], tensorShape: `[${pCount}, ${fmt(visH)}]`, layerRange: [0, VL - 1], dwell: Math.max(1.4, Math.min(5.5, 1 + VL * 0.14)), minPreset: 1 })
    }
    add({ id: 'vision_norm_1', title: `Vision L${VL} Norm 1`, subtitle: `${fmt(visH)}d normalization`, formula: 'LN(P)', role: 'activation', animationKind: 'norm', targetNodeIds: [`vision_layer_${VL}_norm1`], edgeFlowFromIds: ['vision_pos_embed'], edgeFlowToIds: [`vision_layer_${VL}_attn`], tensorShape: `[${pCount}, ${fmt(visH)}]`, minPreset: 2 })
    add({
      id: 'vision_attention',
      title: `Vision L${VL} Bidirectional Attention`,
      subtitle: `${visHeads} patch heads`,
      formula: 'softmax((Q·Kᵀ)/√d_k) · V',
      role: 'vision',
      animationKind: 'softmax',
      targetNodeIds: [`vision_layer_${VL}_attn`],
      edgeFlowFromIds: [`vision_layer_${VL}_norm1`],
      edgeFlowToIds: [`vision_layer_${VL}_norm2`],
      tensorShape: `[${pCount}, ${fmt(visH)}]`,
      attentionMatrix: makeAttnMatrix('bidirectional', Array.from({ length: 5 }, (_, i) => `p${i}`)),
      minPreset: 1,
    })
    add({ id: 'vision_residual_1', title: `Vision L${VL} Residual Add 1`, subtitle: 'p + VisionAttn(p)', formula: 'p_h = p + attn_out', role: 'activation', animationKind: 'residual', targetNodeIds: [`vision_layer_${VL}_res1`], edgeFlowFromIds: [`vision_layer_${VL}_attn`], edgeFlowToIds: [`vision_layer_${VL}_norm2`], tensorShape: `[${pCount}, ${fmt(visH)}]`, minPreset: 2 })
    add({ id: 'vision_norm_2', title: `Vision L${VL} Norm 2`, subtitle: 'Post-attn vision norm', formula: 'LN(P)', role: 'activation', animationKind: 'norm', targetNodeIds: [`vision_layer_${VL}_norm2`], edgeFlowFromIds: [`vision_layer_${VL}_attn`], edgeFlowToIds: [`vision_layer_${VL}_mlp`], tensorShape: `[${pCount}, ${fmt(visH)}]`, minPreset: 2 })
    add({ id: 'vision_mlp', title: `Vision L${VL} MLP`, subtitle: `${fmt(visH)} -> ${fmt(spec.vision.intermediate_size)}`, formula: 'MLP(P)', role: 'vision', animationKind: 'swiglu', targetNodeIds: [`vision_layer_${VL}_mlp`], edgeFlowFromIds: [`vision_layer_${VL}_norm2`], edgeFlowToIds: [`vision_layer_${VL}_res2`], tensorShape: `[${pCount}, ${fmt(visH)}]`, minPreset: 1 })
    add({ id: 'vision_residual_2', title: `Vision L${VL} Residual Add 2`, subtitle: 'p_h + VisionMLP(p_h)', formula: 'p_{l+1} = p_h + mlp_out', role: 'activation', animationKind: 'residual', targetNodeIds: [`vision_layer_${VL}_res2`], edgeFlowFromIds: [`vision_layer_${VL}_mlp`], edgeFlowToIds: ['vision_post_norm'], tensorShape: `[${pCount}, ${fmt(visH)}]`, minPreset: 2 })
    if (VL < visLayers - 1) {
      const remVis = visLayers - 1 - VL
      add({ id: 'vision_layer_stack_after', title: `Vision Layers ${VL + 1}-${visLayers - 1}`, subtitle: `${remVis} remaining vision blocks`, formula: `repeat x${remVis}`, role: 'aggregate', animationKind: 'residual', targetNodeIds: ['vision_layers'], edgeFlowFromIds: [`vision_layer_${VL}_res2`], edgeFlowToIds: ['vision_post_norm'], tensorShape: `[${pCount}, ${fmt(visH)}]`, layerRange: [VL + 1, visLayers - 1], dwell: Math.max(1.4, Math.min(5.5, 1 + remVis * 0.14)), minPreset: 1 })
    }
    if (spec.vision.post_norm) {
      add({ id: 'vision_post_norm', title: 'Vision Post-Norm', subtitle: 'Normalized image features', formula: 'Norm(P_final)', role: 'vision', animationKind: 'norm', targetNodeIds: ['vision_post_norm'], edgeFlowFromIds: ['vision_layers'], edgeFlowToIds: ['projector'], tensorShape: `[${pCount}, ${fmt(visH)}]`, minPreset: 2 })
    }
    if (spec.projector) {
      add({ id: 'projector_merger', title: 'Vision-Text Projector', subtitle: `${grid?.mergedTokens ?? pCount} tokens -> ${fmt(H)}d`, formula: 'Z_img = Projector(P_final)', role: 'adapter', animationKind: 'merger', targetNodeIds: ['projector'], edgeFlowFromIds: ['vision_post_norm'], edgeFlowToIds: ['mm_fusion'], tensorShape: `[${grid?.mergedTokens ?? pCount}, ${fmt(H)}]`, minPreset: 1 })
    }
    if (isVlm && spec.fusion?.strategy !== 'cross_attention') {
      add({ id: 'mm_fusion', title: 'Multimodal Token Fusion', subtitle: 'Interleave image + text embeddings', formula: 'H_0 = splice(X_text, Z_img)', role: 'adapter', animationKind: 'merger', targetNodeIds: ['mm_fusion'], edgeFlowFromIds: ['projector', 'embed_tokens'], edgeFlowToIds: ['layer_0'], tensorShape: `[${seq + (grid?.mergedTokens ?? 0)}, ${fmt(H)}]`, minPreset: 1 })
    }
  }

  if (isPureVision) return stages.filter(s => s.minPreset <= preset)

  if (isEncDec && spec.encoder_decoder) {
    const encLayers = spec.encoder_decoder.encoder_layers
    add({ id: 'enc_input', title: 'Encoder Token Embeddings', subtitle: `W_E ∈ [${fmt(spec.vocab_size)}, ${fmt(H)}]`, formula: 'X_enc = W_E[src_ids]', role: 'weights', animationKind: 'embed', targetNodeIds: ['enc_embed'], edgeFlowFromIds: ['input_tokens'], edgeFlowToIds: ['enc_attn'], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 1 })
    add({
      id: 'enc_attention',
      title: 'Encoder Bidirectional Self-Attention',
      subtitle: `${spec.encoder_decoder.encoder_heads ?? spec.attention.num_heads} encoder heads`,
      formula: 'softmax((Q·Kᵀ)/√d_k) · V',
      role: 'weights',
      animationKind: 'softmax',
      targetNodeIds: ['enc_attn'],
      edgeFlowFromIds: ['enc_embed'],
      edgeFlowToIds: ['enc_mlp'],
      tensorShape: `[${seq}, ${fmt(H)}]`,
      attentionMatrix: makeAttnMatrix('bidirectional', tokLabels),
      minPreset: 1,
    })
    add({ id: 'enc_ffn', title: 'Encoder Layer 0 FFN', subtitle: 'Encoder feed-forward', formula: 'FFN(X_enc)', role: 'weights', animationKind: 'swiglu', targetNodeIds: ['enc_mlp'], edgeFlowFromIds: ['enc_attn'], edgeFlowToIds: ['final_norm'], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 1 })
    if (encLayers > 1) {
      add({ id: 'enc_layer_stack_after', title: `Encoder layers 1-${encLayers - 1}`, subtitle: `${encLayers - 1} encoder repeats`, formula: `repeat x${encLayers - 1}`, role: 'aggregate', animationKind: 'residual', targetNodeIds: ['encoder_layers'], edgeFlowFromIds: ['enc_mlp'], edgeFlowToIds: ['final_norm'], tensorShape: `[${seq}, ${fmt(H)}]`, layerRange: [1, encLayers - 1], dwell: Math.max(1.4, Math.min(5.5, 1 + (encLayers - 1) * 0.14)), minPreset: 1 })
    }
  }

  const heads = spec.attention.num_heads
  const kvHeads = spec.attention.num_kv_heads
  const dh = spec.attention.head_dim
  const totalL = spec.num_layers || 1

  if (L > 0) {
    add({ id: 'layer_stack_before', title: `Layers 0-${L - 1}`, subtitle: `${L} preceding transformer blocks`, formula: `repeat x${L}`, role: 'aggregate', animationKind: 'residual', targetNodeIds: ['layers_stack'], edgeFlowFromIds: ['embed_tokens'], edgeFlowToIds: [`l${L}_norm1`], tensorShape: `[${seq}, ${fmt(H)}]`, layerRange: [0, L - 1], dwell: Math.max(1.4, Math.min(5.5, 1.0 + L * 0.14)), minPreset: 1 })
  }

  const tableHere = spec.delta?.tables?.find(t => t.layer === L)
  if (tableHere) {
    add({ id: 'ngram_table', title: `N-Gram Table (Order ${tableHere.order})`, subtitle: `${fmt(tableHere.rows)} rows × ${tableHere.width}d`, formula: 'E_ng = Lookup(tokens)', role: 'weights', animationKind: 'embed', targetNodeIds: [`l${L}_ngram_table`], edgeFlowFromIds: ['embed_tokens'], edgeFlowToIds: [`l${L}_ple_update`], tensorShape: `[${seq}, ${tableHere.width}]`, minPreset: 2 })
    add({ id: 'ple_update', title: 'Per-Layer Embedding Update', subtitle: `Gated residual injection (${tableHere.kernel}-tap)`, formula: 'h <- h + gate(E_ng)', role: 'activation', animationKind: 'residual', targetNodeIds: [`l${L}_ple_update`], edgeFlowFromIds: [`l${L}_ngram_table`], edgeFlowToIds: [`l${L}_norm1`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })
  }

  const deltaSpec = deltaAt(spec, L)
  const isParallel = spec.norm_mode === 'parallel'
  const isSandwich = spec.norm_mode === 'sandwich'
  const hasMrope = Boolean(spec.fusion?.mrope_section?.length)
  const ropeHere = !deltaSpec && (usesRope(spec, L) || hasMrope)
  const maskMode = resolveLayerMask(spec, L)
  const lt = spec.layer_types?.[L]
  const attnMaskKind: FlowAttentionMatrix['mask'] =
    spec.modality === 'vlm' && spec.fusion?.image_token_bidirectional
      ? 'prefix_bidirectional'
      : isEncoderOnly
        ? 'bidirectional'
        : lt === 'sliding_attention' || lt === 'local'
          ? 'sliding_window'
          : 'causal'

  add({ id: 'norm_1', title: `Layer ${L} Input Norm`, subtitle: spec.norm_type || 'rmsnorm', formula: 'RMSNorm(x)', role: 'activation', animationKind: 'norm', targetNodeIds: [`l${L}_norm1`, `layer_${L}_norm1`], edgeFlowFromIds: tableHere ? [`l${L}_ple_update`] : [], edgeFlowToIds: [`l${L}_attn`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })

  if (deltaSpec) {
    const valHeads = deltaSpec.valueHeads ?? heads
    add({ id: 'attention', title: `Layer ${L} Gated DeltaNet`, subtitle: `${valHeads} recurrent value heads`, formula: 'S_t = alpha_t S_{t-1} + k_t^T (v_t - S_{t-1} k_t)', role: 'weights', animationKind: 'moe', targetNodeIds: [`l${L}_attn`, `layer_${L}_attn`, `layer_${L}_attention`], edgeFlowFromIds: [`l${L}_norm1`], edgeFlowToIds: [`l${L}_delta_state`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 1 })
    for (const dStep of deltaSteps(deltaSpec, H)) {
      add({ id: dStep.id, title: `Layer ${L} ${dStep.title}`, subtitle: dStep.subtitle, formula: dStep.formula, role: dStep.id === 'delta_state' ? 'activation' : 'weights', animationKind: 'residual', targetNodeIds: [`l${L}_${dStep.id}`], edgeFlowFromIds: [`l${L}_norm1`], edgeFlowToIds: [`l${L}_res1`], tensorShape: `[${seq}, ${dStep.width}]`, minPreset: 2 })
    }
  } else {
    const attnTitle = isEncoderOnly
      ? `Layer ${L} Bidirectional Self-Attention`
      : spec.attention.mla
        ? `Layer ${L} Multi-Head Latent Attention (MLA)`
        : maskMode === 'sliding_window'
          ? `Layer ${L} Sliding-Window Attention`
          : `Layer ${L} Self-Attention`
    add({
      id: 'attention',
      title: attnTitle,
      subtitle: `${heads} Q / ${kvHeads} KV heads`,
      formula: 'Attn(Q,K,V) = softmax((Q·Kᵀ)/√d_k + M) · V',
      role: 'weights',
      animationKind: 'softmax',
      targetNodeIds: [`l${L}_attn`, `layer_${L}_attn`, `layer_${L}_attention`],
      edgeFlowFromIds: [`l${L}_norm1`],
      edgeFlowToIds: [`l${L}_res1`],
      tensorShape: `[${seq}, ${fmt(H)}]`,
      attentionMatrix: makeAttnMatrix(attnMaskKind, tokLabels, spec.attention.sliding_window ?? 4),
      minPreset: 1,
    })

    if (spec.attention.mla) {
      add({ id: 'mla_latent_proj', title: `Layer ${L} KV Latent Compression`, subtitle: `d -> ${spec.attention.mla.kv_lora_rank}`, formula: 'c_KV = W_DKV · h', role: 'weights', animationKind: 'qkv', targetNodeIds: [`l${L}_mla_kv`], edgeFlowFromIds: [`l${L}_norm1`], edgeFlowToIds: [`l${L}_mla_up`], tensorShape: `[${seq}, ${spec.attention.mla.kv_lora_rank}]`, minPreset: 2 })
      add({ id: 'mla_up_proj', title: `Layer ${L} MLA Up-Projection`, subtitle: 'c_KV -> K_nope, V', formula: '[K_nope, V] = W_UKV · c_KV', role: 'weights', animationKind: 'qkv', targetNodeIds: [`l${L}_mla_up`], edgeFlowFromIds: [`l${L}_mla_kv`], edgeFlowToIds: [`l${L}_scores`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })
    }
    add({ id: 'qkv_proj', title: `Layer ${L} QKV Projections`, subtitle: 'W_Q, W_K, W_V linear projections', formula: '[Q, K, V] = x · [W_Q, W_K, W_V]', role: 'weights', animationKind: 'qkv', targetNodeIds: [`l${L}_qkv`, `layer_${L}_qkv`], edgeFlowFromIds: [`l${L}_norm1`], edgeFlowToIds: [ropeHere ? `l${L}_rope` : `l${L}_scores`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })

    if (spec.attention.qk_norm) {
      add({ id: 'qk_norm', title: `Layer ${L} QK-Norm`, subtitle: 'Stabilized attention logits', formula: 'Q <- Norm(Q), K <- Norm(K)', role: 'activation', animationKind: 'norm', targetNodeIds: [`l${L}_qk_norm`, `layer_${L}_qk_norm`], edgeFlowFromIds: [`l${L}_qkv`], edgeFlowToIds: [ropeHere ? `l${L}_rope` : `l${L}_scores`], tensorShape: `[${seq}, ${heads}, ${dh}]`, minPreset: 2 })
    }

    if (ropeHere) {
      add({ id: 'rope', title: hasMrope ? `Layer ${L} M-RoPE (Multimodal Rotary)` : `Layer ${L} RoPE`, subtitle: `theta=${fmt(spec.rope_theta)}`, formula: 'q_m = R(theta, m) · q', role: 'activation', animationKind: 'rope', targetNodeIds: [`l${L}_rope`, `layer_${L}_rope`], edgeFlowFromIds: [`l${L}_qkv`], edgeFlowToIds: [`l${L}_scores`], tensorShape: `[${seq}, ${heads}, ${dh}]`, minPreset: 2 })
    }

    add({ id: 'attn_scores_softmax', title: `Layer ${L} Scaled Dot-Product & Softmax`, subtitle: maskMode === 'causal' ? 'Causal lower-triangular mask' : 'Attention weights', formula: 'P = softmax(Q·Kᵀ / √d_k + M)', role: 'activation', animationKind: 'softmax', targetNodeIds: [`l${L}_scores`, `layer_${L}_scores`], edgeFlowFromIds: [ropeHere ? `l${L}_rope` : `l${L}_qkv`], edgeFlowToIds: [`l${L}_o_proj`], tensorShape: `[${heads}, ${seq}, ${seq}]`, attentionMatrix: makeAttnMatrix(attnMaskKind, tokLabels), minPreset: 2 })
    add({ id: 'attn_context', title: `Layer ${L} Attention Context`, subtitle: 'P · V weighted value mix', formula: 'C = P · V', role: 'activation', animationKind: 'softmax', targetNodeIds: [`l${L}_context`], edgeFlowFromIds: [`l${L}_scores`], edgeFlowToIds: [`l${L}_o_proj`], tensorShape: `[${heads}, ${seq}, ${dh}]`, minPreset: 2 })
    add({ id: 'o_proj', title: `Layer ${L} Output Projection`, subtitle: 'Concatenated heads -> residual width', formula: 'y = (P · V) · W_O', role: 'weights', animationKind: 'qkv', targetNodeIds: [`l${L}_o_proj`], edgeFlowFromIds: [`l${L}_scores`], edgeFlowToIds: [`l${L}_res1`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })
  }

  if (isSandwich) {
    add({ id: 'post_attn_norm', title: `Layer ${L} Post-Attn Norm`, subtitle: 'Sandwich branch norm', formula: 'x <- x + Norm(attn_out)', role: 'activation', animationKind: 'norm', targetNodeIds: [`l${L}_post_attn_ln`], edgeFlowFromIds: [`l${L}_o_proj`], edgeFlowToIds: [`l${L}_res1`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })
  }

  if (isEncDec || (isVlm && spec.fusion?.cross_attention_layers?.includes(L))) {
    add({ id: 'cross_attention', title: 'Cross-Attention', subtitle: 'Decoder Q attends to encoder/vision memory K,V', formula: 'CrossAttn(Q_dec, K_enc, V_enc)', role: 'adapter', animationKind: 'softmax', targetNodeIds: [`l${L}_cross_attn`], edgeFlowFromIds: ['enc_final_norm'], edgeFlowToIds: [`l${L}_norm2`], tensorShape: `[${seq}, ${fmt(H)}]`, attentionMatrix: makeAttnMatrix('cross_attention', tokLabels), minPreset: 1 })
  }

  if (!isParallel) {
    add({ id: 'residual_1', title: `Layer ${L} Residual Add 1`, subtitle: 'x + Mixer(x)', formula: 'h = x + mixer_out', role: 'activation', animationKind: 'residual', targetNodeIds: [`l${L}_res1`, `layer_${L}_res1`], edgeFlowFromIds: [`l${L}_attn`], edgeFlowToIds: [`l${L}_norm2`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })
    add({ id: 'norm_2', title: `Layer ${L} Post-Attn / Pre-FFN Norm`, subtitle: spec.norm_type || 'rmsnorm', formula: 'RMSNorm(h)', role: 'activation', animationKind: 'norm', targetNodeIds: [`l${L}_norm2`, `layer_${L}_norm2`], edgeFlowFromIds: [`l${L}_res1`], edgeFlowToIds: [`l${L}_ffn`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })
  }

  const moeHere = isLayerMoe(spec, L) && spec.moe
  if (moeHere) {
    const nExp = moeHere.num_experts
    const topK = moeHere.experts_per_tok
    const routing: FlowMoeRouting = {
      numExperts: nExp,
      expertsPerTok: topK,
      activeExperts: Array.from({ length: Math.min(topK, nExp) }, (_, i) => i),
      gateWeights: Array.from({ length: Math.min(topK, nExp) }, (_, i) => Number((1 / Math.max(1, topK) + (i === 0 ? 0.08 : -0.04)).toFixed(2))),
      sharedExperts: moeHere.shared_experts ?? undefined,
      sharedIntermediateSize: moeHere.shared_expert_intermediate_size ?? undefined,
    }
    add({ id: 'ffn_or_moe', title: `Layer ${L} Sparse MoE (Top-${topK} / ${nExp})`, subtitle: `${topK} active of ${nExp} experts`, formula: 'sum_{i in TopK} g_i(x) * Expert_i(x)', role: 'weights', animationKind: 'moe', targetNodeIds: [`l${L}_moe`, `layer_${L}_ffn`], edgeFlowFromIds: [`l${L}_norm2`], edgeFlowToIds: [`l${L}_res2`], tensorShape: `[${seq}, ${fmt(H)}]`, moeRouting: routing, minPreset: 1 })
    add({ id: 'moe_router', title: `Layer ${L} MoE Router`, subtitle: `Top-${topK} softmax gate`, formula: 'g = softmax(TopK(x · W_gate))', role: 'weights', animationKind: 'moe', targetNodeIds: [`l${L}_router`], edgeFlowFromIds: [`l${L}_norm2`], edgeFlowToIds: [`l${L}_experts`], tensorShape: `[${seq}, ${nExp}]`, moeRouting: routing, minPreset: 2 })
    add({ id: 'moe_experts', title: `Layer ${L} Routed Experts`, subtitle: `${nExp} experts (${moeHere.moe_intermediate_size ?? '?'}d)`, formula: 'E_i(x) = W_down(act(W_gate x) * W_up x)', role: 'weights', animationKind: 'moe', targetNodeIds: [`l${L}_experts`], edgeFlowFromIds: [`l${L}_router`], edgeFlowToIds: [`l${L}_res2`], tensorShape: `[${seq}, ${fmt(H)}]`, moeRouting: routing, minPreset: 2 })
  } else {
    const I = spec.intermediate_size || 0
    const act = spec.activation || 'swiglu'
    const gated = spec.is_gated_mlp ?? (act.includes('silu') || act.includes('swiglu') || act.includes('geglu') || act.includes('reglu') || act.includes('gelu_pytorch_tanh'))
    add({ id: 'ffn_or_moe', title: `Layer ${L} FFN (${act})`, subtitle: `${fmt(H)} -> ${fmt(I)} -> ${fmt(H)}`, formula: gated ? 'W_down(act(W_gate x) * W_up x)' : 'W_2(act(W_1 x))', role: 'weights', animationKind: 'swiglu', targetNodeIds: [`l${L}_ffn`, `layer_${L}_ffn`], edgeFlowFromIds: [`l${L}_norm2`], edgeFlowToIds: [`l${L}_res2`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 1 })
    if (gated) {
      add({ id: 'ffn_gate_up', title: `Layer ${L} Up / Gate Projections`, subtitle: `Expand ${fmt(H)} -> ${fmt(I)}`, formula: 'u = x · W_up, g = x · W_gate', role: 'weights', animationKind: 'swiglu', targetNodeIds: [`l${L}_ffn_up`], edgeFlowFromIds: [`l${L}_norm2`], edgeFlowToIds: [`l${L}_ffn_down`], tensorShape: `[${seq}, ${fmt(I)}]`, minPreset: 2 })
      add({ id: 'ffn_activation', title: `Layer ${L} Gated Activation (${act})`, subtitle: 'Elementwise SiLU / GELU gate', formula: 'h_act = act(g) ⊙ u', role: 'activation', animationKind: 'swiglu', targetNodeIds: [`l${L}_ffn_act`], edgeFlowFromIds: [`l${L}_ffn_up`], edgeFlowToIds: [`l${L}_ffn_down`], tensorShape: `[${seq}, ${fmt(I)}]`, minPreset: 2 })
      add({ id: 'ffn_down', title: `Layer ${L} Down Projection`, subtitle: `Compress ${fmt(I)} -> ${fmt(H)}`, formula: 'y = h_act · W_down', role: 'weights', animationKind: 'swiglu', targetNodeIds: [`l${L}_ffn_down`], edgeFlowFromIds: [`l${L}_ffn_act`], edgeFlowToIds: [`l${L}_res2`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })
    } else {
      add({ id: 'ffn_fc1', title: `Layer ${L} FFN Up Projection`, subtitle: `Expand ${fmt(H)} -> ${fmt(I)}`, formula: 'u = x · W_1', role: 'weights', animationKind: 'swiglu', targetNodeIds: [`l${L}_ffn_fc1`], edgeFlowFromIds: [`l${L}_norm2`], edgeFlowToIds: [`l${L}_ffn_act`], tensorShape: `[${seq}, ${fmt(I)}]`, minPreset: 2 })
      add({ id: 'ffn_activation', title: `Layer ${L} Activation (${act})`, subtitle: 'Non-linear elementwise activation', formula: 'h_act = act(u)', role: 'activation', animationKind: 'swiglu', targetNodeIds: [`l${L}_ffn_act`], edgeFlowFromIds: [`l${L}_ffn_fc1`], edgeFlowToIds: [`l${L}_ffn_fc2`], tensorShape: `[${seq}, ${fmt(I)}]`, minPreset: 2 })
      add({ id: 'ffn_fc2', title: `Layer ${L} FFN Down Projection`, subtitle: `Compress ${fmt(I)} -> ${fmt(H)}`, formula: 'y = h_act · W_2', role: 'weights', animationKind: 'swiglu', targetNodeIds: [`l${L}_ffn_fc2`], edgeFlowFromIds: [`l${L}_ffn_act`], edgeFlowToIds: [`l${L}_res2`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })
    }
  }

  if (isSandwich) {
    add({ id: 'post_ffn_norm', title: `Layer ${L} Post-FFN Norm`, subtitle: 'Sandwich FFN norm', formula: 'x <- x + Norm(ffn_out)', role: 'activation', animationKind: 'norm', targetNodeIds: [`l${L}_post_ffn_ln`], edgeFlowFromIds: [`l${L}_ffn`], edgeFlowToIds: [`l${L}_res2`], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })
  }

  add({ id: 'residual_2', title: isParallel ? `Layer ${L} Parallel Residual Add` : `Layer ${L} Residual Add 2`, subtitle: isParallel ? 'x + Attn(x) + MLP(x)' : 'h + FFN(h)', formula: isParallel ? 'x_{l+1} = x + attn + mlp' : 'x_{l+1} = h + ffn', role: 'activation', animationKind: 'residual', targetNodeIds: [`l${L}_res2`, `layer_${L}_res2`], edgeFlowFromIds: [`l${L}_ffn`], edgeFlowToIds: ['final_norm'], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 2 })

  if (L < totalL - 1) {
    const rem = totalL - 1 - L
    add({ id: 'layer_stack_after', title: `Layers ${L + 1}-${totalL - 1}`, subtitle: `${rem} repeating transformer blocks`, formula: `repeat x${rem}`, role: 'aggregate', animationKind: 'residual', targetNodeIds: ['layers_stack'], edgeFlowFromIds: [`l${L}_res2`], edgeFlowToIds: ['final_norm'], tensorShape: `[${seq}, ${fmt(H)}]`, layerRange: [L + 1, totalL - 1], dwell: Math.max(1.4, Math.min(5.5, 1.0 + rem * 0.14)), minPreset: 1 })
  }

  add({ id: 'final_norm', title: 'Final Normalization', subtitle: spec.norm_type || 'rmsnorm', formula: 'Norm(x_last)', role: 'activation', animationKind: 'norm', targetNodeIds: ['final_norm'], edgeFlowFromIds: ['layers_stack'], edgeFlowToIds: isEncoderOnly ? [] : ['lm_head'], tensorShape: `[${seq}, ${fmt(H)}]`, minPreset: 1 })

  if (!isEncoderOnly && !isEncDec) {
    add({ id: 'lm_head', title: spec.tied_embeddings ? 'LM Head (Tied Embeddings)' : 'LM Head Projection', subtitle: `${fmt(H)} -> ${fmt(spec.vocab_size)} logits`, formula: 'logits = x · W_lm^T', role: 'output', animationKind: 'logits', targetNodeIds: ['lm_head'], edgeFlowFromIds: ['final_norm'], edgeFlowToIds: ['output_logits'], tensorShape: `[${seq}, ${fmt(spec.vocab_size)}]`, minPreset: 1 })
    add({ id: 'output_logits', title: 'Next-Token Probabilities', subtitle: `Softmax over ${fmt(spec.vocab_size)} vocab`, formula: 'p = softmax(logits[-1] / T)', role: 'output', animationKind: 'logits', targetNodeIds: ['output_logits'], edgeFlowFromIds: ['lm_head'], edgeFlowToIds: [], tensorShape: `[1, ${fmt(spec.vocab_size)}]`, topPredictions: [{ label: 'Paris', prob: 0.78 }, { label: 'Lyon', prob: 0.08 }, { label: 'Marseille', prob: 0.04 }], minPreset: 1 })
  }

  return stages.filter(s => s.minPreset <= preset)
}

export function narrateStage(
  stage: FlowStage,
  ctx: { spec: ArchSpec; tokens: string[]; grid: VisionPatchGrid | null; layer: number; visionLayer: number; seqLen?: number }
): StageNarration {
  if (stage.richMeta) {
    return {
      chapter: stage.richMeta.chapter,
      headline: stage.richMeta.headline,
      body: stage.richMeta.body,
      legend: stage.richMeta.legend,
      analogy: stage.richMeta.analogy,
    }
  }
  const H = fmt(ctx.spec.hidden_size)
  if (stage.id === 'cross_attention') {
    return {
      chapter: 'Cross-Attention',
      headline: `Decoder queries attend across frozen encoder memory (${H}d)`,
      body: ['Decoder hidden states supply Q while finalized encoder states provide K and V across all source tokens.'],
      legend: [{ role: 'adapter', text: 'Cross-attention bridge' }, { role: 'act', text: 'Target token queries' }],
    }
  }
  if (stage.id === 'enc_layer_stack_after' && stage.layerRange) {
    return {
      chapter: `Encoder layers ${stage.layerRange[0]}-${stage.layerRange[1]}`,
      headline: `Repeating bidirectional encoder stack builds contextual memory [${H}d]`,
      body: [`Passes representations through ${stage.layerRange[1] - stage.layerRange[0] + 1} encoder blocks before freezing memory.`],
      legend: [{ role: 'agg', text: 'Repeated encoder blocks' }],
    }
  }
  if (stage.layerRange) {
    const [a, b] = stage.layerRange
    return {
      chapter: stage.id.startsWith('vision_') ? `Vision layers ${a}-${b}` : `Transformer layers ${a}-${b}`,
      headline: `${stage.title}: transforming ${H}d token states across ${b - a + 1} blocks`,
      body: [stage.subtitle, `Formula: ${stage.formula}`],
      legend: [{ role: 'agg', text: 'Repeated layer stack' }, { role: 'weight', text: 'Block projections' }],
    }
  }
  const roleMap: Record<FlowStage['role'], AtlasRole> = {
    input: 'io', tokenizer: 'io', weights: 'weight', activation: 'act',
    aggregate: 'agg', vision: 'vision', adapter: 'adapter', output: 'io',
  }
  return {
    chapter: stage.title,
    headline: `${stage.title} (${stage.tensorShape})`,
    body: [stage.subtitle, `Computation: ${stage.formula}`],
    legend: [{ role: roleMap[stage.role] ?? 'act', text: stage.subtitle }],
  }
}

export function getWalkthroughSteps(
  spec: ArchSpec,
  tree?: SemanticNode | null,
  _layout?: DiagramLayout | null,
  _preset: DetailPreset = 2,
  selectedLayer = 0,
  selectedVisionLayer = 0
): WalkthroughStep[] {
  const nodes = collectNodes(tree)
  const H = spec.hidden_size || 0

  if (spec.modality === 'structural' && spec.structural) {
    const comps = spec.structural.root.children.length > 0 ? spec.structural.root.children : [spec.structural.root]
    return comps.map((c, idx) => {
      const firstShape = c.tensors[0]?.shape
      return {
        id: idx === 0 ? 'tour_structural_overview' : `tour_struct_${idx}`,
        phase: 'Checkpoint Component',
        title: `${c.name} (${c.opKind})`,
        nodeId: c.id,
        component: 'head',
        summary: `SafeTensors component '${c.name}' with ${c.tensorCount} tensors and ${fmt(c.params)} parameters.`,
        formula: firstShape ? `W ∈ [${firstShape.join(', ')}]` : `${c.opKind}(x)`,
        inputShape: firstShape ? `[B, ..., ${firstShape[firstShape.length - 1]}]` : '[B, ...]',
        outputShape: firstShape ? `[B, ..., ${firstShape[0]}]` : '[B, ...]',
        pills: [{ label: c.opKind.toUpperCase(), role: 'weight' }, { label: `${c.tensorCount} tensors`, role: 'dim' }],
        tensors: [],
        flopsPerToken: null,
        kvCacheBytesPerToken: null,
      }
    })
  }

  const steps: WalkthroughStep[] = []
  const grid = spec.vision ? buildVisionPatches(spec) : null
  const isVision = spec.modality === 'vision'
  const isVlm = spec.modality === 'vlm'
  const isEncDec = spec.modality === 'encoder_decoder'
  const isEncOnly = spec.modality === 'encoder_only'

  if (spec.vision && grid && (isVision || isVlm || isEncDec)) {
    const vh = spec.vision.hidden_size || H
    const visHeads = spec.vision.attention?.num_heads ?? '?'
    steps.push({
      id: 'tour_vision_patch',
      phase: 'Vision Stem',
      title: 'Vision Patch Embedding',
      nodeId: 'vision_patch_embed',
      component: 'vision',
      summary: `Splits [B, ${grid.channels}, ${grid.imageHeight}, ${grid.imageWidth}] into ${grid.numPatches} patches of ${grid.patchSize}px.`,
      formula: `P_0 = Conv2d(I, [${vh}, ${grid.channels}, ${grid.patchSize}, ${grid.patchSize}])`,
      inputShape: `[B, ${grid.channels}, ${grid.imageHeight}, ${grid.imageWidth}]`,
      outputShape: `[1, ${grid.totalVisionTokens}, ${vh}]`,
      pills: [{ label: `${grid.patchSize}px Patch`, role: 'vision' }, { label: `${grid.totalVisionTokens} Tokens`, role: 'dim' }],
      tensors: evidenceFor(nodes, ['vision_embed']),
      flopsPerToken: 2 * grid.channels * grid.patchSize * grid.patchSize * vh,
      kvCacheBytesPerToken: null,
    })
    steps.push({
      id: 'tour_vision_attn',
      phase: `Vision Layer ${selectedVisionLayer}`,
      title: 'Bidirectional Vision Attention',
      nodeId: `vision_layer_${selectedVisionLayer}_attn`,
      component: 'vision',
      summary: `All-to-all bidirectional patch self-attention across ${visHeads} heads.`,
      formula: 'Attn(Q, K, V) = softmax((Q · Kᵀ) / √d_k) · V — bidirectional',
      inputShape: `[1, ${grid.totalVisionTokens}, ${vh}]`,
      outputShape: `[1, ${grid.totalVisionTokens}, ${vh}]`,
      pills: [{ label: 'Bidirectional', role: 'vision' }, { label: `${visHeads} Heads`, role: 'dim' }],
      tensors: evidenceFor(nodes, ['vision_block']),
      flopsPerToken: null,
      kvCacheBytesPerToken: null,
      maskMode: 'bidirectional',
    })
    if (spec.projector) {
      const pills: WalkthroughTokenPill[] = [{ label: spec.projector.kind, role: 'proj' }]
      if (grid.spatialMergeSize > 1) pills.push({ label: `${grid.spatialMergeSize}×${grid.spatialMergeSize} Merge`, role: 'proj' })
      steps.push({
        id: 'tour_projector',
        phase: 'Vision-Text Projector',
        title: `Projector (${spec.projector.in_dim} -> ${spec.projector.out_dim})`,
        nodeId: 'projector',
        component: 'projector',
        summary: `Aligns ${grid.totalVisionTokens} vision tokens into ${grid.mergedTokens} language-space tokens of width ${H}.`,
        formula: `Z_img = Projector(P_final) ∈ [${grid.mergedTokens}, ${H}]`,
        inputShape: `[1, ${grid.totalVisionTokens}, ${spec.projector.in_dim}]`,
        outputShape: `[1, ${grid.mergedTokens}, ${spec.projector.out_dim}]`,
        pills,
        tensors: evidenceFor(nodes, ['projector']),
        flopsPerToken: 2 * spec.projector.in_dim * spec.projector.out_dim,
        kvCacheBytesPerToken: null,
      })
    }
  }

  if (isVision) return steps

  if (isEncDec && spec.encoder_decoder) {
    steps.push({
      id: 'tour_seq2seq_encoder',
      phase: 'Encoder Stack',
      title: `Bidirectional Encoder (${spec.encoder_decoder.encoder_layers}L)`,
      nodeId: 'encoder_layers',
      component: 'text',
      summary: `Encodes source sequence across ${spec.encoder_decoder.encoder_layers} bidirectional layers at width ${H}.`,
      formula: 'M_enc = EncoderStack(X_src)',
      inputShape: `[1, S_src, ${H}]`,
      outputShape: `[1, S_src, ${H}]`,
      pills: [{ label: `${spec.encoder_decoder.encoder_layers} Enc Layers`, role: 'act' }],
      tensors: evidenceFor(nodes, ['attention_block', 'ffn_block']),
      flopsPerToken: null,
      kvCacheBytesPerToken: spec.kv_cache_per_token_bytes ?? null,
      maskMode: 'bidirectional',
    })
  }

  const vlmCrossHere = isVlm && Boolean(spec.fusion?.cross_attention_layers?.includes(selectedLayer))
  const isCross = isEncDec || vlmCrossHere
  const mla = spec.attention.mla
  const heads = spec.attention.num_heads
  const kvHeads = spec.attention.num_kv_heads
  const dh = spec.attention.head_dim

  let attnFlops: number | null = null
  if (mla && H) {
    const qLora = mla.q_lora_rank ?? 0
    attnFlops =
      (qLora > 0
        ? 2 * H * qLora + 2 * qLora * heads * (mla.qk_nope_head_dim + mla.qk_rope_head_dim)
        : 2 * H * heads * (mla.qk_nope_head_dim + mla.qk_rope_head_dim)) +
      2 * H * (mla.kv_lora_rank + mla.qk_rope_head_dim) +
      2 * mla.kv_lora_rank * heads * (mla.qk_nope_head_dim + mla.v_head_dim) +
      2 * heads * mla.v_head_dim * H
  } else if (H && heads) {
    attnFlops = 2 * H * heads * dh + 4 * H * kvHeads * dh + 2 * heads * dh * H
  }

  const attnMaskMode: ExplainerMaskMode = isCross ? 'cross_attention' : resolveLayerMask(spec, selectedLayer)
  const attnKindLabel = isCross
    ? 'Cross-Attention'
    : mla
      ? 'Multi-Head Latent Attention (MLA)'
      : kvHeads < heads
        ? 'GQA Attention'
        : isEncOnly
          ? 'Bidirectional Self-Attention'
          : 'Multi-Head Attention'

  const primaryAttnStep: WalkthroughStep = {
    id: isEncDec ? 'tour_seq2seq_cross_attn' : 'tour_attn',
    phase: `Layer ${selectedLayer} Attention`,
    title: attnKindLabel,
    nodeId: `l${selectedLayer}_attn`,
    component: 'text',
    summary: isCross
      ? 'Attends text queries against projected vision/encoder memory via Cross-Attention.'
      : `${attnKindLabel} with ${heads} Q heads and ${kvHeads} KV groups (d_h=${dh}).`,
    formula: isCross
      ? 'CrossAttn(Q_text, K_vis, V_vis) = softmax((Q_text · K_visᵀ) / √d_k) · V_vis'
      : isEncOnly
        ? 'Attn(Q, K, V) = softmax((Q · Kᵀ) / √d_k) · V'
        : 'Attn(Q, K, V) = softmax((Q · Kᵀ) / √d_k + M_causal) · V',
    inputShape: `[1, S, ${fmt(H)}]`,
    outputShape: `[1, S, ${fmt(H)}]`,
    pills: [{ label: attnKindLabel, role: 'kv' }, { label: `${heads}Q/${kvHeads}KV`, role: 'dim' }],
    tensors: evidenceFor(nodes, ['attention_block']),
    flopsPerToken: attnFlops,
    kvCacheBytesPerToken: spec.kv_cache_per_token_bytes ?? null,
    maskMode: attnMaskMode,
  }
  steps.push(primaryAttnStep)
  if (isEncDec) {
    steps.push({ ...primaryAttnStep, id: 'tour_attn' })
  }

  const moe = isLayerMoe(spec, selectedLayer) && spec.moe ? spec.moe : null
  const I = spec.intermediate_size || 0
  const act = spec.activation || 'swiglu'
  const gated = spec.is_gated_mlp ?? (act.includes('silu') || act.includes('swiglu') || act.includes('geglu'))
  const ffnFlops = moe
    ? 6 * H * ((moe.moe_intermediate_size ?? I) * moe.experts_per_tok + (moe.shared_expert_intermediate_size ?? 0) * (moe.shared_experts ?? 0))
    : H && I
      ? (gated ? 6 : 4) * H * I
      : null

  steps.push({
    id: 'tour_ffn',
    phase: `Layer ${selectedLayer} FFN`,
    title: moe ? `Sparse MoE (${moe.experts_per_tok}/${moe.num_experts} active)` : `Feed-Forward (${act})`,
    nodeId: `l${selectedLayer}_ffn`,
    component: 'text',
    summary: moe
      ? `Routes each token to ${moe.experts_per_tok} of ${moe.num_experts} experts${moe.shared_experts ? ` + ${moe.shared_experts} shared expert` : ''}.`
      : `Non-linear projection ${fmt(H)} -> ${fmt(I)} -> ${fmt(H)}.`,
    formula: moe ? 'y = sum_{k in TopK} g_k(x) * Expert_k(x)' : 'y = W_down(SiLU(W_gate · x) * (W_up · x))',
    inputShape: `[1, S, ${fmt(H)}]`,
    outputShape: `[1, S, ${fmt(H)}]`,
    pills: moe ? [{ label: `Top-${moe.experts_per_tok}/${moe.num_experts}`, role: 'moe' }] : [{ label: `${fmt(I)}d FFN`, role: 'weight' }],
    tensors: evidenceFor(nodes, moe ? ['moe_block'] : ['ffn_block']),
    flopsPerToken: ffnFlops,
    kvCacheBytesPerToken: null,
  })

  if (!isEncOnly) {
    steps.push({
      id: 'tour_lm_head',
      phase: 'Output Head',
      title: spec.tied_embeddings ? 'Tied LM Head' : 'LM Head',
      nodeId: 'lm_head',
      component: 'head',
      summary: `Projects ${fmt(H)}d final hidden states across ${fmt(spec.vocab_size)} vocabulary logits.`,
      formula: 'logits = Norm(x_L) · W_lm^T',
      inputShape: `[1, S, ${fmt(H)}]`,
      outputShape: `[1, S, ${fmt(spec.vocab_size)}]`,
      pills: [{ label: `${fmt(spec.vocab_size)} vocab`, role: 'head' }],
      tensors: evidenceFor(nodes, ['head']),
      flopsPerToken: H && spec.vocab_size ? 2 * H * spec.vocab_size : null,
      kvCacheBytesPerToken: null,
    })
  }

  return steps
}
