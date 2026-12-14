/**
 * Shared SafeTensors claiming, shape extraction, and 3-preset fragment helpers for Layer-0 Atomic Traits.
 */
import type {
  ClaimedTensorRef,
  ExplanationBeat,
  GraphEdge,
  GraphNode,
  SubgraphFragment,
  TensorPatternSpec,
  TensorRecord,
  TraitContext,
} from '../core/ir'

const SCALE_RE = /(?:weight_scale(?:_inv)?|scale_inv|input_scale|activation_scale|weight_amax|amax|qzeros)$/i
const BIAS_RE = /\.bias$/i

export function toClaimedRefs(matched: Record<string, TensorRecord>): ClaimedTensorRef[] {
  return Object.values(matched).map(t => ({
    name: t.key,
    shape: t.shape,
    dtype: t.dtype,
    shard: t.shard,
    numel: t.numel,
  }))
}

export function compileRegexes(patterns: string[]): RegExp[] {
  return patterns.map(p => new RegExp(p, 'i'))
}

/**
 * Self-claiming matcher: claims all tensors whose `relativeKey` or `key` satisfies any required/optional pattern,
 * plus automatically claims companion `.bias` and FP8/quant scale tensors sharing the same leaf stem.
 */
export function claimMatchingTensors(
  tensors: TensorRecord[],
  spec: TensorPatternSpec
): Record<string, TensorRecord> {
  const forbidden = compileRegexes(spec.forbiddenPatterns ?? [])
  const required = compileRegexes(spec.requiredPatterns)
  const optional = compileRegexes(spec.optionalPatterns ?? [])
  const allMatch = [...required, ...optional]

  // Check if at least one required pattern matches before claiming
  const hasAllReq =
    required.length === 0 ||
    required.every(re => tensors.some(t => re.test(t.relativeKey) || re.test(t.key)))
  if (!hasAllReq) {
    // Still allow optional self-claiming ONLY when optional is explicitly used as multi-variant matcher
    if (required.length > 0) return {}
  }

  const out: Record<string, TensorRecord> = {}
  const claimedStems = new Set<string>()
  for (const t of tensors) {
    if (forbidden.some(re => re.test(t.relativeKey) || re.test(t.key))) continue
    if (allMatch.some(re => re.test(t.relativeKey) || re.test(t.key))) {
      out[t.key] = t
      const stem = t.relativeKey.replace(/\.(?:weight|bias|weight_scale_inv|weight_scale|scale_inv|qzeros)$/i, '')
      claimedStems.add(stem)
    }
  }
  // Claim companion bias / FP8 weight_scale_inv tensors belonging to claimed modules
  for (const t of tensors) {
    if (out[t.key]) continue
    if (!BIAS_RE.test(t.relativeKey) && !SCALE_RE.test(t.relativeKey)) continue
    const stem = t.relativeKey.replace(/\.(?:bias|weight_scale_inv|weight_scale|scale_inv|input_scale|activation_scale|weight_amax|amax|qzeros)$/i, '')
    if (claimedStems.has(stem)) {
      out[t.key] = t
    }
  }
  return out
}

/**
 * Claims tensors where AT LEAST ONE required pattern matches (for polymorphic variants across HF model repos).
 */
export function claimAnyMatchingTensors(
  tensors: TensorRecord[],
  patterns: string[],
  forbiddenPatterns: string[] = []
): Record<string, TensorRecord> {
  const forbidden = compileRegexes(forbiddenPatterns)
  const res = compileRegexes(patterns)
  const out: Record<string, TensorRecord> = {}
  const stems = new Set<string>()
  for (const t of tensors) {
    if (forbidden.some(re => re.test(t.relativeKey) || re.test(t.key))) continue
    if (res.some(re => re.test(t.relativeKey) || re.test(t.key))) {
      out[t.key] = t
      stems.add(t.relativeKey.replace(/\.(?:weight|bias|weight_scale_inv|weight_scale|scale_inv|qzeros)$/i, ''))
    }
  }
  for (const t of tensors) {
    if (out[t.key]) continue
    if (!BIAS_RE.test(t.relativeKey) && !SCALE_RE.test(t.relativeKey)) continue
    const stem = t.relativeKey.replace(/\.(?:bias|weight_scale_inv|weight_scale|scale_inv|input_scale|activation_scale|weight_amax|amax|qzeros)$/i, '')
    if (stems.has(stem)) out[t.key] = t
  }
  return out
}

export function findFirstTensor(matched: Record<string, TensorRecord>, re: RegExp): TensorRecord | undefined {
  for (const t of Object.values(matched)) {
    if (!BIAS_RE.test(t.relativeKey) && !SCALE_RE.test(t.relativeKey) && (re.test(t.relativeKey) || re.test(t.key))) {
      return t
    }
  }
  return undefined
}

export function hasFp8Scales(matched: Record<string, TensorRecord>): boolean {
  return Object.values(matched).some(t => SCALE_RE.test(t.relativeKey) || t.dtype?.startsWith('F8'))
}

export function hasBiasTensors(matched: Record<string, TensorRecord>): boolean {
  return Object.values(matched).some(t => BIAS_RE.test(t.relativeKey))
}

export function fmtDimList(shape?: number[]): string {
  if (!shape || shape.length === 0) return 'keys-only'
  return `[${shape.join(' x ')}]`
}

export function deriveAttentionTensorStats(matched: Record<string, TensorRecord>) {
  const q = findFirstTensor(matched, /(?:^|\.)(?:q_proj|q_lin|query|wq)(?:\.|$)/)
  const k = findFirstTensor(matched, /(?:^|\.)(?:k_proj|k_lin|key|wk)(?:\.|$)/)
  const v = findFirstTensor(matched, /(?:^|\.)(?:v_proj|v_lin|value|wv)(?:\.|$)/)
  const o = findFirstTensor(matched, /(?:^|\.)(?:o_proj|out_proj|wo|c_proj)(?:\.|$)/)
  const qkvFused = findFirstTensor(matched, /(?:^|\.)(?:qkv_proj|query_key_value|Wqkv|c_attn)(?:\.|$)/)
  const qNorm = findFirstTensor(matched, /(?:^|\.)q_norm(?:\.|$)/)
  const kNorm = findFirstTensor(matched, /(?:^|\.)k_norm(?:\.|$)/)
  const kvA = findFirstTensor(matched, /(?:^|\.)kv_a_proj_with_mqa(?:\.|$)/)
  const qA = findFirstTensor(matched, /(?:^|\.)q_a_proj(?:\.|$)/)
  const kvB = findFirstTensor(matched, /(?:^|\.)kv_b_proj(?:\.|$)/)

  const dModel = o?.shape?.[1] ?? q?.shape?.[1] ?? qkvFused?.shape?.[1] ?? kvA?.shape?.[1] ?? null
  const qOut = q?.shape?.[0] ?? null
  const kOut = k?.shape?.[0] ?? null
  const vOut = v?.shape?.[0] ?? null
  const gqaRatio = qOut && kOut && kOut > 0 ? Math.max(1, Math.round(qOut / kOut)) : null
  const kvSavingsPct = gqaRatio && gqaRatio > 1 ? Math.round((1 - 1 / gqaRatio) * 1000) / 10 : 0
  const kvLoraRank = kvA?.shape?.[0] ?? null
  const qLoraRank = qA?.shape?.[0] ?? null

  return {
    q,
    k,
    v,
    o,
    qkvFused,
    qNorm,
    kNorm,
    kvA,
    qA,
    kvB,
    dModel,
    qOut,
    kOut,
    vOut,
    gqaRatio,
    kvSavingsPct,
    kvLoraRank,
    qLoraRank,
    hasBias: hasBiasTensors(matched),
    hasFp8: hasFp8Scales(matched),
  }
}

export function deriveFfnTensorStats(matched: Record<string, TensorRecord>) {
  const gate = findFirstTensor(matched, /(?:^|\.)(?:gate_proj|w1|wi_0|gate_up_proj)(?:\.|$)/)
  const up = findFirstTensor(matched, /(?:^|\.)(?:up_proj|w3|wi_1|fc1)(?:\.|$)/)
  const down = findFirstTensor(matched, /(?:^|\.)(?:down_proj|w2|wo|fc2|c_proj)(?:\.|$)/)
  const router = findFirstTensor(matched, /(?:^|\.)(?:router|gate)(?:\.weight|$)/)
  const shared = findFirstTensor(matched, /shared_expert/)

  const expertIds = new Set<number>()
  for (const t of Object.values(matched)) {
    const m = /experts\.(\d+)\./.exec(t.relativeKey)
    if (m) expertIds.add(Number(m[1]))
  }
  const stackedExperts = findFirstTensor(matched, /experts\.(?:gate_up_proj|down_proj|w1|w2|w3)/)
  const routedExperts =
    expertIds.size > 0
      ? Math.max(...expertIds) + 1
      : stackedExperts?.shape && stackedExperts.shape.length >= 3
        ? stackedExperts.shape[0]
        : 0

  const dModel = gate?.shape?.[1] ?? down?.shape?.[0] ?? null
  const intermediate = gate?.shape?.[0] ?? up?.shape?.[0] ?? down?.shape?.[1] ?? null
  const expansionRatio =
    dModel && intermediate && dModel > 0 ? Math.round((intermediate / dModel) * 100) / 100 : null

  return {
    gate,
    up,
    down,
    router,
    shared,
    routedExperts,
    hasSharedExpert: Boolean(shared),
    dModel,
    intermediate,
    expansionRatio,
    hasBias: hasBiasTensors(matched),
    hasFp8: hasFp8Scales(matched),
  }
}

export function mkPresetSubgraph(
  ctx: TraitContext,
  rootNode: GraphNode,
  childNodes: GraphNode[],
  edges: GraphEdge[]
): SubgraphFragment {
  const claimedKeys = Object.keys(ctx.matchedTensors)
  return {
    nodes: [rootNode, ...childNodes],
    edges,
    entryNodeId: rootNode.id,
    exitNodeId: rootNode.id,
    claimedKeys,
  }
}

export function mkBeat(
  ctx: TraitContext,
  suffix: string,
  opts: Omit<ExplanationBeat, 'id'>
): ExplanationBeat {
  return {
    id: `${ctx.prefix}${ctx.slotId}.${suffix}`,
    ...opts,
  }
}
