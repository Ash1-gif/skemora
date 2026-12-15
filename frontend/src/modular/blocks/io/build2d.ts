import type { SemanticNode } from '../../../engine/semantic/types'
import type { ParamSource } from '../../../engine/spec'
import type { Block2DContext } from '../types'
import type { IoDetectedSpec } from './detect'

export function buildEmbeddings2D(
  detected: IoDetectedSpec,
  ctx: Block2DContext,
): { embNodeRaw: SemanticNode; posEmbNode?: SemanticNode } {
  const { spec, component: comp, hiddenSize: h, isSeq2SeqEnc, isSeq2SeqDec, helpers } = ctx
  const { tref, findAny, resolveParamInfo, getShapeStr } = helpers
  const v = ctx.vocabSize !== undefined ? ctx.vocabSize : detected.vocabSize
  const isGpt2 = spec.model_type.toLowerCase() === 'gpt2'
  const isBloom = spec.model_type.toLowerCase() === 'bloom'
  const chronos = spec.encoder_decoder?.chronos

  const embTs = [
    ...findAny('embedding', comp),
    ...(comp !== 'text' ? findAny('embedding', 'text') : []),
  ]
  const embEst = v != null ? v * h : null
  const embLabel =
    chronos && isSeq2SeqEnc
      ? 'Chronos Patch Input'
      : isSeq2SeqDec
        ? 'Decoder Token Embed'
        : isSeq2SeqEnc
          ? 'Encoder Token Embed'
          : 'Token embedding layer'
  const embNodeRaw: SemanticNode = {
    id: 'embed_tokens',
    kind: 'embedding',
    label: embLabel,
    sublabel:
      chronos && isSeq2SeqEnc
        ? `Patch ${chronos.input_patch_size ?? 16} → ${h} hidden (ctx ${chronos.context_length ?? 'L'})`
        : v != null
          ? `Vocabulary: ${v.toLocaleString()} tokens → ${h} hidden`
          : `Vocabulary: unknown → ${h} hidden`,
    badge: 'EMBED',
    component: comp,
    tensors: embTs.map(tref),
    ...resolveParamInfo(embTs, embEst),
    in_dim: v,
    out_dim: h,
    shape_str: embTs[0]?.shape ? getShapeStr(embTs[0].shape) : v != null ? `[${v} × ${h}]` : null,
    dtype: embTs[0]?.dtype || null,
    is_expandable: true,
    default_detail_level: 1,
    description: 'Maps discrete input token IDs or patches to dense hidden vectors.',
    evidence: embTs[0]?.name || (isGpt2 ? 'transformer.wte.weight' : isBloom ? 'word_embeddings.weight' : 'model.embed_tokens.weight'),
  }

  let posEmbNode: SemanticNode | undefined
  if (detected.positional === 'learned') {
    const posTs = findAny('pos_embedding', 'text')
    const ctxLen = spec.context_length || null
    const posEst = ctxLen ? ctxLen * h : null
    posEmbNode = {
      id: 'pos_embedding',
      kind: 'pos_embedding',
      label: 'Learned Pos Embed (wpe)',
      sublabel: ctxLen ? `Positions 0..${ctxLen - 1} → ${h}` : `Learned positional table → ${h}`,
      badge: 'POS EMBED',
      component: 'text',
      tensors: posTs.map(tref),
      ...resolveParamInfo(posTs, posEst),
      in_dim: ctxLen,
      out_dim: h,
      shape_str: posTs[0]?.shape ? getShapeStr(posTs[0].shape) : ctxLen ? `[${ctxLen} × ${h}]` : null,
      dtype: posTs[0]?.dtype || null,
      is_expandable: false,
      default_detail_level: 1,
      description: 'Adds learned absolute position vectors to token embeddings.',
      evidence: posTs[0]?.name || 'transformer.wpe.weight',
    }
  }

  return { embNodeRaw, posEmbNode }
}

export function buildIoHead2D(detected: IoDetectedSpec, ctx: Block2DContext): SemanticNode {
  const { spec, hiddenSize: h, isEncoder, helpers } = ctx
  const { tref, findAny, resolveParamInfo, getShapeStr } = helpers
  const v = ctx.vocabSize !== undefined ? ctx.vocabSize : detected.vocabSize
  const embTs = [
    ...findAny('embedding', ctx.component),
    ...(ctx.component !== 'text' ? findAny('embedding', 'text') : []),
  ]
  const headTs = [
    ...findAny('lm_head', 'head'),
    ...(isEncoder ? findAny('encoder_pooler', 'head') : []),
    ...(isEncoder && detected.encoderHeadType === 'classifier' ? findAny('vision_classifier', 'vision') : []),
  ]

  if (isEncoder && detected.encoderHeadType === 'pooler') {
    const poolTs = findAny('encoder_pooler', 'head')
    return {
      id: 'lm_head',
      kind: 'lm_head',
      label: poolTs.length > 0 ? 'Encoder Pooler ([CLS])' : 'Encoder Sequence Output',
      sublabel: poolTs.length > 0 ? `Pooled dense [${h} → ${h}] + tanh` : `Bidirectional representations [B, S, ${h}]`,
      badge: 'POOLER',
      component: 'head',
      tensors: poolTs.map(tref),
      ...resolveParamInfo(poolTs, poolTs.length > 0 ? h * h + h : 0),
      in_dim: h,
      out_dim: h,
      shape_str: poolTs[0]?.shape ? getShapeStr(poolTs[0].shape) : `[B, S, ${h}]`,
      dtype: poolTs[0]?.dtype || null,
      is_expandable: false,
      default_detail_level: 1,
      description: 'Outputs contextualized token embeddings or a pooled sentence representation.',
      evidence: poolTs[0]?.name || 'Hidden state output from final encoder layer',
    }
  }

  if (isEncoder && detected.encoderHeadType === 'classifier') {
    const nl = detected.numLabels ?? 2
    return {
      id: 'lm_head',
      kind: 'lm_head',
      label: 'Classifier / Reranker Head',
      sublabel: `Projects ${h} → ${nl} output score${nl === 1 ? '' : 's'}`,
      badge: 'HEAD',
      component: 'head',
      tensors: headTs.map(tref),
      ...resolveParamInfo(headTs, nl * h),
      in_dim: h,
      out_dim: nl,
      shape_str: headTs[0]?.shape ? getShapeStr(headTs[0].shape) : `[${nl} × ${h}]`,
      dtype: headTs[0]?.dtype || null,
      is_expandable: false,
      default_detail_level: 1,
      description: 'Scores sequences or pairs using pooled encoder representations.',
      evidence: headTs[0]?.name || 'classifier.weight',
    }
  }

  const isTied = Boolean(
    spec.tied_embeddings && !headTs.some(t => t.shape && t.shape.length === 2 && t.shape[0] === v),
  )
  const headEst = isTied ? 0 : v != null ? h * v : null
  const headP = isTied
    ? { params: 0, verified_params: null, estimated_params: 0, param_source: 'config_estimate' as ParamSource }
    : resolveParamInfo(headTs, headEst)

  return {
    id: 'lm_head',
    kind: 'lm_head',
    label: isEncoder
      ? isTied
        ? 'Masked LM Head (tied)'
        : 'Masked LM Head'
      : isTied
        ? 'Linear output layer (tied)'
        : 'Linear output layer',
    sublabel: isTied
      ? v != null
        ? `Tied to embed_tokens (${h} → ${v.toLocaleString()}, 0 unique params)`
        : 'Tied to embed_tokens (0 unique params)'
      : v != null
        ? `Unembeds ${h} → ${v.toLocaleString()} logits`
        : `Unembeds ${h} → unknown vocab logits`,
    badge: isEncoder ? (isTied ? 'TIED MLM' : 'MLM HEAD') : isTied ? 'TIED HEAD' : 'HEAD',
    component: 'head',
    tensors: headTs.map(tref),
    ...headP,
    in_dim: h,
    out_dim: v,
    shape_str: headTs[0]?.shape
      ? getShapeStr(headTs[0].shape)
      : v != null
        ? `[${v} × ${h}]${isTied ? ' (tied)' : ''}`
        : null,
    dtype: headTs[0]?.dtype || embTs[0]?.dtype || null,
    is_expandable: true,
    default_detail_level: 1,
    description: isEncoder
      ? 'Projects masked token hidden states back onto the vocabulary to predict masked tokens.'
      : isTied
        ? 'Weight-tied to embed_tokens (0 additional trainable parameters); projects final hidden states to vocabulary logits.'
        : 'Projects final hidden representations into vocabulary logits.',
    evidence: headTs[0]?.name || (isTied ? 'Tied with embed_tokens (tie_word_embeddings=true)' : 'lm_head.weight'),
  }
}
