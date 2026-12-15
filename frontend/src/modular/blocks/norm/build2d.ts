import type { SemanticNode } from '../../../engine/semantic/types'
import type { ModelComponent, TensorInfo, TensorRef } from '../../../graph/types'
import type { BlockTensorHelpers } from '../types'
import type { Block2DContext } from '../types'
import type { NormDetectedSpec } from './detect'

export interface NormNodeOpts {
  id: string
  kind: SemanticNode['kind']
  label: string
  sublabel: string
  h: number
  normType: string
  layerIndex?: number
  component: ModelComponent
  ts: TensorInfo[]
  fallbackEvidence: string
  description?: string
  tref: (t: TensorInfo) => TensorRef
  resolveParamInfo: BlockTensorHelpers['resolveParamInfo']
  getShapeStr: BlockTensorHelpers['getShapeStr']
}

export function buildNormNode(opts: NormNodeOpts): SemanticNode {
  const mult = opts.normType === 'layernorm' ? 2 : 1
  const est = opts.h > 0 ? mult * opts.h : null
  const p = opts.resolveParamInfo(opts.ts, est)
  return {
    id: opts.id,
    kind: opts.kind,
    label: opts.label,
    sublabel: opts.sublabel,
    badge: 'NORM',
    layerIndex: opts.layerIndex,
    component: opts.component,
    tensors: opts.ts.map(opts.tref),
    ...p,
    in_dim: opts.h,
    out_dim: opts.h,
    shape_str: opts.ts[0]?.shape ? opts.getShapeStr(opts.ts[0].shape) : `[${opts.h}]`,
    dtype: opts.ts[0]?.dtype || null,
    is_expandable: false,
    default_detail_level: 1,
    description: opts.description,
    evidence: opts.ts[0]?.name || opts.fallbackEvidence,
  }
}

export function assembleNormedBlockChildren(
  detected: NormDetectedSpec,
  ctx: Block2DContext & { attnNode: SemanticNode; ffnNode: SemanticNode },
): { children: SemanticNode[]; orderLabel: string } {
  const { spec, layerIdx: L, hiddenSize: h, attnNode, ffnNode, helpers } = ctx
  const { findAny, tref, resolveParamInfo, getShapeStr } = helpers
  const comp = ctx.component
  const isGpt2 = spec.model_type.toLowerCase() === 'gpt2'
  const isBloom = spec.model_type.toLowerCase() === 'bloom'
  const normLabelBase = ctx.normLabelBase ?? detected.normLabelBase

  const norm1Ts = findAny(detected.deltaStreams ? 'attn_hyper' : 'input_layernorm', comp)
  const norm2Ts = findAny(detected.deltaStreams ? 'mlp_hyper' : 'post_attention_layernorm', comp)
  const preFfnNormTs = findAny('pre_feedforward_layernorm', comp)
  const postFfnNormTs = findAny('post_feedforward_layernorm', comp)

  const res1Node: SemanticNode = {
    id: `layer_${L}_res1`,
    kind: 'residual_add_1',
    label: '⊕ Residual Connection 1',
    sublabel: 'Input added to Attention output',
    badge: 'RESIDUAL',
    layerIndex: L,
    component: 'text',
    shape_str: `[B, seq, ${h}]`,
    is_expandable: false,
    default_detail_level: 1,
    description: 'Preserves residual identity highway around attention.',
  }
  const res2Node: SemanticNode = {
    id: `layer_${L}_res2`,
    kind: 'residual_add_2',
    label: '⊕ Residual Connection 2',
    sublabel: 'Residual 1 added to FFN output',
    badge: 'RESIDUAL',
    layerIndex: L,
    component: 'text',
    shape_str: `[B, seq, ${h}]`,
    is_expandable: false,
    default_detail_level: 1,
    description: 'Preserves residual identity highway around feed-forward block.',
  }

  const mkNorm = (opts: Omit<NormNodeOpts, 'tref' | 'resolveParamInfo' | 'getShapeStr'>) =>
    buildNormNode({ ...opts, tref, resolveParamInfo, getShapeStr })

  const blockChildren: SemanticNode[] = []
  let blockOrderLabel = 'Norm1 → Attention → Res1 → Norm2 → FFN → Res2'

  if (detected.normMode === 'sandwich') {
    const preAttnNorm = mkNorm({
      id: `layer_${L}_norm1`,
      kind: 'norm_1',
      label: `Pre-Attn ${normLabelBase}`,
      sublabel: `input_layernorm [${h}]`,
      h,
      normType: detected.normType,
      layerIndex: L,
      component: 'text',
      ts: norm1Ts,
      fallbackEvidence: `model.layers.${L}.input_layernorm.weight`,
      description: 'Pre-attention normalization (Sandwich Norm 1/4).',
    })
    const postAttnNorm = mkNorm({
      id: `layer_${L}_post_attn_norm`,
      kind: 'post_attn_norm',
      label: `Post-Attn ${normLabelBase}`,
      sublabel: `post_attention_layernorm [${h}]`,
      h,
      normType: detected.normType,
      layerIndex: L,
      component: 'text',
      ts: norm2Ts,
      fallbackEvidence: `model.layers.${L}.post_attention_layernorm.weight`,
      description: 'Post-attention normalization before residual add (Sandwich Norm 2/4).',
    })
    const preFfnNorm = mkNorm({
      id: `layer_${L}_norm2`,
      kind: 'norm_2',
      label: `Pre-FFN ${normLabelBase}`,
      sublabel: `pre_feedforward_layernorm [${h}]`,
      h,
      normType: detected.normType,
      layerIndex: L,
      component: 'text',
      ts: preFfnNormTs,
      fallbackEvidence: `model.layers.${L}.pre_feedforward_layernorm.weight`,
      description: 'Pre-FFN normalization (Sandwich Norm 3/4).',
    })
    const postFfnNorm = mkNorm({
      id: `layer_${L}_post_ffn_norm`,
      kind: 'post_ffn_norm',
      label: `Post-FFN ${normLabelBase}`,
      sublabel: `post_feedforward_layernorm [${h}]`,
      h,
      normType: detected.normType,
      layerIndex: L,
      component: 'text',
      ts: postFfnNormTs,
      fallbackEvidence: `model.layers.${L}.post_feedforward_layernorm.weight`,
      description: 'Post-FFN normalization before residual add (Sandwich Norm 4/4).',
    })
    blockChildren.push(preAttnNorm, attnNode, postAttnNorm, res1Node, preFfnNorm, ffnNode, postFfnNorm, res2Node)
    blockOrderLabel = 'Pre-Attn Norm → Attn → Post-Attn Norm → Res1 → Pre-FFN Norm → FFN → Post-FFN Norm → Res2'
  } else if (detected.normMode === 'post') {
    const postAttnNorm = mkNorm({
      id: `layer_${L}_norm1`,
      kind: 'norm_1',
      label: `Post-Attn ${normLabelBase}`,
      sublabel: `Post-Attention Normalization [${h}]`,
      h,
      normType: detected.normType,
      layerIndex: L,
      component: 'text',
      ts: norm2Ts.length > 0 ? norm2Ts : norm1Ts,
      fallbackEvidence: `model.layers.${L}.post_attention_layernorm.weight`,
      description: 'Post-LN: normalizes attention output before residual add.',
    })
    const postFfnNorm = mkNorm({
      id: `layer_${L}_norm2`,
      kind: 'norm_2',
      label: `Post-FFN ${normLabelBase}`,
      sublabel: `Post-FFN Normalization [${h}]`,
      h,
      normType: detected.normType,
      layerIndex: L,
      component: 'text',
      ts: postFfnNormTs.length > 0 ? postFfnNormTs : norm2Ts,
      fallbackEvidence: `model.layers.${L}.post_feedforward_layernorm.weight`,
      description: 'Post-LN: normalizes FFN output before residual add.',
    })
    blockChildren.push(attnNode, postAttnNorm, res1Node, ffnNode, postFfnNorm, res2Node)
    blockOrderLabel = 'Attention → Post-Attn Norm → Res1 → FFN → Post-FFN Norm → Res2'
  } else if (detected.normMode === 'parallel') {
    const norm1 = mkNorm({
      id: `layer_${L}_norm1`,
      kind: 'norm_1',
      label: detected.parallelNorms === 2 ? `2 x ${normLabelBase} (Attn / FFN)` : `Shared ${normLabelBase}`,
      sublabel: detected.parallelNorms === 2 ? `Two norms of the same input [${h}]` : `Parallel Block Normalization [${h}]`,
      h,
      normType: detected.normType,
      layerIndex: L,
      component: 'text',
      ts: norm1Ts,
      fallbackEvidence: `model.layers.${L}.input_layernorm.weight`,
      description:
        detected.parallelNorms === 2
          ? 'Two separate norms of the same block input: one feeds Attention, the other feeds the FFN; both run in parallel.'
          : 'Shared input normalization feeding both Attention and FFN in parallel.',
    })
    blockChildren.push(norm1, attnNode, ffnNode, res2Node)
    blockOrderLabel = 'Norm → (Attention || FFN) → Res'
  } else {
    const norm1 = mkNorm({
      id: `layer_${L}_norm1`,
      kind: 'norm_1',
      label: `${normLabelBase} 1`,
      sublabel: `Pre-Attention Normalization [${h}]`,
      h,
      normType: detected.normType,
      layerIndex: L,
      component: 'text',
      ts: norm1Ts,
      fallbackEvidence: isGpt2
        ? `transformer.h.${L}.ln_1.weight`
        : isBloom
          ? `h.${L}.input_layernorm.weight`
          : `model.layers.${L}.input_layernorm.weight`,
      description: 'Normalizes input activation variance before the attention block (Pre-LN).',
    })
    const norm2 = mkNorm({
      id: `layer_${L}_norm2`,
      kind: 'norm_2',
      label: `${normLabelBase} 2`,
      sublabel: `Pre-FFN Normalization [${h}]`,
      h,
      normType: detected.normType,
      layerIndex: L,
      component: 'text',
      ts: norm2Ts,
      fallbackEvidence: isGpt2
        ? `transformer.h.${L}.ln_2.weight`
        : isBloom
          ? `h.${L}.post_attention_layernorm.weight`
          : `model.layers.${L}.post_attention_layernorm.weight`,
      description: 'Normalizes post-attention activations before the FFN block (Pre-LN).',
    })
    if (detected.deltaStreams) {
      for (const [i, node] of [norm1, norm2].entries()) {
        node.label = i === 0 ? 'Attention hyper-connection' : 'MLP hyper-connection'
        node.sublabel = `${detected.deltaStreams} residual streams`
        node.description = 'Normalizes and mixes residual streams before the branch, then gates its contribution back into each stream.'
        node.evidence = node.tensors?.[0]?.name ?? 'hc_count'
        node.shape_str = null
        Object.assign(node, resolveParamInfo(i === 0 ? norm1Ts : norm2Ts, null))
      }
    }
    blockChildren.push(norm1, attnNode, res1Node, norm2, ffnNode, res2Node)
  }

  return { children: blockChildren, orderLabel: blockOrderLabel }
}

export function buildNorm2D(detected: NormDetectedSpec, ctx: Block2DContext): SemanticNode {
  const finTs = ctx.helpers.findAny('final_norm', ctx.component)
  const isGpt2 = ctx.spec.model_type.toLowerCase() === 'gpt2'
  const isBloom = ctx.spec.model_type.toLowerCase() === 'bloom'
  return buildNormNode({
    id: ctx.idPrefix || 'final_norm',
    kind: 'final_norm',
    label: ctx.isSeq2SeqEnc ? `Encoder Final ${detected.normLabelBase}` : `Final ${detected.normLabelBase}`,
    sublabel: `Final Output Normalization [${ctx.hiddenSize}]`,
    h: ctx.hiddenSize,
    normType: detected.normType,
    component: ctx.component,
    ts: finTs,
    fallbackEvidence: isGpt2 ? 'transformer.ln_f.weight' : isBloom ? 'ln_f.weight' : 'model.norm.weight',
    description: ctx.isEncoder
      ? 'Final normalization applied after the encoder stack.'
      : 'Final normalization applied before the language model unembedding head.',
    tref: ctx.helpers.tref,
    resolveParamInfo: ctx.helpers.resolveParamInfo,
    getShapeStr: ctx.helpers.getShapeStr,
  })
}
