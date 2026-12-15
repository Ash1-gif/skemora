/**
 * Deterministic BlockScheduleIR Cycle Detector & Fused Shape Algebra (`src/modular/evidence/topology.ts`).
 *
 * Extracts physical layer structure, heterogeneous schedules (uniform, staged warmup, periodic cycles,
 * multi-component containers), and verified shapes from SafeTensors + config.json scalars without
 * ever overwriting config.json runtime scalars with hardcoded guesses.
 */
import type {
  BlockScheduleIR,
  BlockSchedulePattern,
  BlockVariantCluster,
  ProvenanceTag,
  SafeTensorsSourceKind,
  ShapeAlgebraMetrics,
  TensorEntry,
  TensorShapeMeta,
} from './types'

const DEFAULT_LAYER_KEY_RE =
  /^((?:[a-z0-9_]+\.)*?(?:layers|h|block|blocks|encoder\.layer|decoder\.layer|transformer_blocks|single_transformer_blocks|double_blocks|single_blocks|joint_blocks|down_blocks|up_blocks|stages))\.(\d+)\.(.+)$/i

const QUANT_SCALE_KEY_RE = /(?:\.weight_scale_inv|\.weight_scale|\.scale_inv|\.scales)$/i

function numelOf(shape?: number[]): number | null {
  if (!shape || shape.length === 0) return null
  let total = 1
  for (const d of shape) {
    if (!Number.isFinite(d) || d <= 0) return null
    total *= d
  }
  return total
}

function normalizeFingerprintKey(relKey: string): string {
  return relKey
    .replace(/\.experts\.(\d+)\./g, '.experts.*.')
    .replace(/\.layer\.(\d+)\./g, '.layer.*.')
    .replace(/\.resnets\.(\d+)\./g, '.resnets.*.')
    .replace(/\.attentions\.(\d+)\./g, '.attentions.*.')
}

function formatIndexRanges(indices: number[]): string {
  if (indices.length === 0) return ''
  const sorted = [...indices].sort((a, b) => a - b)
  const ranges: string[] = []
  let start = sorted[0]
  let prev = sorted[0]
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === prev + 1) {
      prev = sorted[i]
    } else {
      ranges.push(start === prev ? `${start}` : `${start}-${prev}`)
      start = prev = sorted[i]
    }
  }
  ranges.push(start === prev ? `${start}` : `${start}-${prev}`)
  return ranges.join(', ')
}

function inferClusterLabel(relKeys: string[], indices: number[]): string {
  const joined = relKeys.join(' ').toLowerCase()
  const mixer = joined.includes('linear_attn')
    ? 'Gated DeltaNet / Linear Attn'
    : joined.includes('kv_a_proj_with_mqa')
      ? 'MLA Attention'
      : joined.includes('mixer.') || joined.includes('ssm')
        ? 'SSM / Mamba Mixer'
        : joined.includes('q_norm')
          ? 'Attention + QK-Norm'
          : joined.includes('self_attn') || joined.includes('q_proj') || joined.includes('qkv')
            ? 'Self-Attention'
            : 'Backbone Block'

  const ffn = joined.includes('shared_expert')
    ? 'Shared+Routed MoE'
    : joined.includes('experts.') || joined.includes('block_sparse_moe')
      ? 'Sparse MoE'
      : joined.includes('gate_proj') || joined.includes('gate_up_proj')
        ? 'Dense SwiGLU'
        : joined.includes('fc1')
          ? 'Dense MLP'
          : ''

  const tag = ffn ? `${mixer} + ${ffn}` : mixer
  const rangeStr = formatIndexRanges(indices)
  return rangeStr ? `${tag} (Layers ${rangeStr})` : tag
}

function matchLayerKey(
  key: string,
  customMatchers: RegExp[]
): { prefix: string; layerIndex: number; relativeKey: string } | null {
  if (/(?:^|\.)(?:quantizer|rvq|vq)\.layers\.\d+\./i.test(key)) {
    return null
  }
  for (const re of customMatchers) {
    const m = re.exec(key)
    if (m) {
      const idx = Number(m[1] ?? m[2])
      if (Number.isFinite(idx)) {
        const marker = `.${idx}.`
        const pos = key.indexOf(marker)
        if (pos > 0) {
          const prefix = key.slice(0, pos)
          const rel = key.slice(pos + marker.length)
          if (prefix && rel) return { prefix, layerIndex: idx, relativeKey: rel }
        }
      }
    }
  }
  const def = DEFAULT_LAYER_KEY_RE.exec(key)
  if (!def) return null
  return {
    prefix: def[1],
    layerIndex: Number(def[2]),
    relativeKey: def[3],
  }
}

function detectPeriodicCycle(variantMap: number[]): number | undefined {
  if (variantMap.length < 4 || new Set(variantMap).size < 2) return undefined
  for (let period = 2; period <= Math.min(8, Math.floor(variantMap.length / 2)); period++) {
    let matches = true
    for (let i = 0; i < variantMap.length; i++) {
      if (variantMap[i] !== variantMap[i % period]) {
        matches = false
        break
      }
    }
    if (matches) return period
  }
  return undefined
}

export function parseBlockSchedule(
  weightMap: Record<string, string>,
  tensorMeta: Record<string, TensorShapeMeta> = {},
  source: SafeTensorsSourceKind = 'index_json',
  customLayerPrefixPatterns: string[] = []
): BlockScheduleIR {
  const customMatchers = customLayerPrefixPatterns.map(p => new RegExp(p))
  const allTensors: TensorEntry[] = []
  const globalTensors: TensorEntry[] = []
  const layerTensorsByIndex: Record<number, TensorEntry[]> = {}
  const prefixSet = new Set<string>()
  const samplePrefixByLayer = new Map<number, string>()
  const quantizedScaleKeys: string[] = []

  const entries = Object.entries(weightMap).sort(([a], [b]) => a.localeCompare(b))
  for (const k of Object.keys(tensorMeta)) {
    if (!(k in weightMap) && QUANT_SCALE_KEY_RE.test(k)) quantizedScaleKeys.push(k)
  }
  for (const [key, shard] of entries) {
    const meta = tensorMeta[key]
    if (QUANT_SCALE_KEY_RE.test(key)) quantizedScaleKeys.push(key)

    const matched = matchLayerKey(key, customMatchers)
    if (matched) {
      prefixSet.add(matched.prefix)
      if (!samplePrefixByLayer.has(matched.layerIndex)) {
        samplePrefixByLayer.set(matched.layerIndex, matched.prefix)
      }
      const rec: TensorEntry = {
        key,
        relativeKey: matched.relativeKey,
        shard,
        shape: meta?.shape,
        dtype: meta?.dtype,
        numel: numelOf(meta?.shape),
        layerIndex: matched.layerIndex,
      }
      allTensors.push(rec)
      if (!layerTensorsByIndex[matched.layerIndex]) layerTensorsByIndex[matched.layerIndex] = []
      layerTensorsByIndex[matched.layerIndex].push(rec)
    } else {
      const rec: TensorEntry = {
        key,
        relativeKey: key,
        shard,
        shape: meta?.shape,
        dtype: meta?.dtype,
        numel: numelOf(meta?.shape),
      }
      allTensors.push(rec)
      globalTensors.push(rec)
    }
  }

  const layerIndices = Object.keys(layerTensorsByIndex)
    .map(Number)
    .sort((a, b) => a - b)
  const layerCount = layerIndices.length > 0 ? Math.max(...layerIndices) + 1 : 0

  const groupByFp = new Map<string, BlockVariantCluster>()
  const variantMap: number[] = Array.from({ length: layerCount }, () => 0)

  for (const idx of layerIndices) {
    const recs = layerTensorsByIndex[idx] ?? []
    const uniqueNorm = Array.from(new Set(recs.map(r => normalizeFingerprintKey(r.relativeKey)))).sort()
    const prefix = samplePrefixByLayer.get(idx) ?? ''
    const fp = `${prefix}::${uniqueNorm.join('|')}`

    let cluster = groupByFp.get(fp)
    if (!cluster) {
      const relKeys = Array.from(new Set(recs.map(r => r.relativeKey))).sort()
      cluster = {
        variantId: groupByFp.size,
        fingerprint: fp,
        layerIndices: [],
        samplePrefix: prefix,
        relativeKeys: relKeys,
        inferredLabel: '',
      }
      groupByFp.set(fp, cluster)
    }
    cluster.layerIndices.push(idx)
    variantMap[idx] = cluster.variantId
  }

  const variants = Array.from(groupByFp.values())
  for (const v of variants) {
    v.inferredLabel = inferClusterLabel(v.relativeKeys, v.layerIndices)
  }

  // Count dense prefix layers before first sparse/heterogeneous variant
  let densePrefixCount = 0
  if (variants.length > 1) {
    const isDenseCluster = (v: BlockVariantCluster) =>
      !v.relativeKeys.some(k => /(?:experts\.|block_sparse_moe)/i.test(k))
    for (let i = 0; i < variantMap.length; i++) {
      const cluster = variants[variantMap[i]]
      if (cluster && isDenseCluster(cluster)) densePrefixCount++
      else break
    }
  }

  const cyclePeriod = detectPeriodicCycle(variantMap)
  let pattern: BlockSchedulePattern = 'uniform'
  if (source === 'declarative_classical') {
    pattern = 'declarative_classical'
  } else if (source === 'multi_component_index') {
    pattern = 'multi_component'
  } else if (cyclePeriod) {
    pattern = 'periodic_cycle'
  } else if (variants.length > 1) {
    pattern = 'staged_warmup'
  }

  return {
    pattern,
    layerCount,
    variantMap,
    variants,
    globalTensors,
    layerTensorsByIndex,
    allTensors,
    quantizedScaleKeys,
    layerPrefixes: Array.from(prefixSet),
    ...(cyclePeriod ? { cyclePeriod } : {}),
    densePrefixCount,
  }
}

function numVal(obj: Record<string, any> | null | undefined, ...keys: string[]): number | undefined {
  if (!obj) return undefined
  for (const k of keys) {
    const v = obj[k]
    if (typeof v === 'number' && Number.isFinite(v) && v > 0) return v
  }
  return undefined
}

export function computeShapeAlgebra(input: {
  rawConfig: Record<string, any> | null
  subConfigs: Record<string, Record<string, any>>
  schedule: BlockScheduleIR
  tensorMeta: Record<string, TensorShapeMeta>
}): ShapeAlgebraMetrics {
  const { rawConfig, subConfigs, schedule, tensorMeta } = input
  const textCfg = rawConfig?.text_config ?? rawConfig?.llm_config ?? subConfigs.transformer ?? rawConfig ?? {}

  const findShape = (re: RegExp): number[] | undefined => {
    for (const [k, v] of Object.entries(tensorMeta)) {
      if (v.shape?.length && re.test(k)) return v.shape
    }
    return undefined
  }

  const embedShape = findShape(/(?:^|\.)(?:embed_tokens|word_embeddings|wte|shared)\.weight$/i)
  const qShape = findShape(/(?:^|\.)(?:self_attn\.q_proj|SelfAttention\.q)\.weight$/i)
  const kShape = findShape(/(?:^|\.)(?:self_attn\.k_proj|SelfAttention\.k)\.weight$/i)
  const qkvFusedShape = findShape(/(?:^|\.)(?:self_attn\.(?:qkv_proj|W_pack)|c_attn)\.weight$/i)
  const qNormShape = findShape(/(?:^|\.)(?:q_norm|q_layernorm)\.weight$/i)
  const gateShape = findShape(/(?:^|\.)(?:mlp\.(?:gate_proj|w1)|DenseReluDense\.wi(?:_0)?)\.weight$/i)
  const gateUpFusedShape = findShape(/(?:^|\.)mlp\.gate_up_proj\.weight$/i)
  const moeGateShape = findShape(/(?:^|\.)(?:experts\.\d+\.(?:gate_proj|w1))\.weight$/i)
  const sharedGateShape = findShape(/(?:^|\.)shared_experts?\.(?:gate_proj|w1)\.weight$/i)
  const kvAShape = findShape(/(?:^|\.)kv_a_proj_with_mqa\.weight$/i)
  const qAShape = findShape(/(?:^|\.)q_a_proj\.weight$/i)

  const cfgHidden = numVal(textCfg, 'hidden_size', 'd_model', 'n_embd')
  const stHidden = embedShape && embedShape.length >= 2 ? embedShape[1] : undefined
  const hiddenSize = stHidden ?? cfgHidden
  const hiddenProvenance: ProvenanceTag | undefined = stHidden
    ? 'verified_safetensors'
    : cfgHidden
      ? 'config_json'
      : undefined

  const cfgVocab = numVal(textCfg, 'vocab_size')
  const stVocab = embedShape && embedShape.length >= 2 ? embedShape[0] : undefined
  const vocabSize = stVocab ?? cfgVocab
  const vocabProvenance: ProvenanceTag | undefined = stVocab
    ? 'verified_safetensors'
    : cfgVocab
      ? 'config_json'
      : undefined

  const cfgLayers = numVal(textCfg, 'num_hidden_layers', 'num_layers', 'n_layer')
  const numLayers = schedule.layerCount > 0 ? schedule.layerCount : cfgLayers ?? 0
  const numLayersProvenance: ProvenanceTag =
    schedule.layerCount > 0 ? 'verified_safetensors' : cfgLayers ? 'config_json' : 'inferred'

  const cfgHeads = numVal(textCfg, 'num_attention_heads', 'num_heads', 'n_head')
  const cfgKvHeads = numVal(textCfg, 'num_key_value_heads', 'num_kv_heads')
  const cfgHeadDim = numVal(textCfg, 'head_dim', 'd_kv')
  const stHeadDim = qNormShape && qNormShape.length === 1 ? qNormShape[0] : undefined
  const headDim = cfgHeadDim ?? stHeadDim ?? (hiddenSize && cfgHeads ? Math.round(hiddenSize / cfgHeads) : undefined)
  const headDimProvenance: ProvenanceTag | undefined = cfgHeadDim
    ? 'config_json'
    : stHeadDim
      ? 'verified_safetensors'
      : headDim
        ? 'inferred'
        : undefined

  const stHeads = qShape && headDim ? Math.round(qShape[0] / headDim) : undefined
  const numAttentionHeads = cfgHeads ?? stHeads
  const headsProvenance: ProvenanceTag | undefined = cfgHeads
    ? 'config_json'
    : stHeads
      ? 'verified_safetensors'
      : undefined

  const stKvHeads = kShape && headDim ? Math.round(kShape[0] / headDim) : undefined
  const numKvHeads = cfgKvHeads ?? stKvHeads ?? numAttentionHeads
  const kvHeadsProvenance: ProvenanceTag | undefined = cfgKvHeads
    ? 'config_json'
    : stKvHeads
      ? 'verified_safetensors'
      : numKvHeads
        ? 'inferred'
        : undefined

  const cfgInter = numVal(textCfg, 'intermediate_size', 'd_ff', 'n_inner')
  const stInter = gateShape?.[0] ?? (gateUpFusedShape ? Math.round(gateUpFusedShape[0] / 2) : undefined)
  const intermediateSize = stInter ?? cfgInter
  const intermediateProvenance: ProvenanceTag | undefined = stInter
    ? 'verified_safetensors'
    : cfgInter
      ? 'config_json'
      : undefined

  // Physical expert counting from weight_map keys (exact across entire model even if only 3 shards probed)
  let maxExpertIdx = -1
  let hasSharedExpert = false
  let hasLmHead = false
  let hasEmbed = false
  let hasQkNorm = Boolean(qNormShape)
  let hasAttnBias = false

  for (const t of schedule.allTensors) {
    const expM = /\.experts\.(\d+)\./.exec(t.key)
    if (expM) {
      const idx = Number(expM[1])
      if (idx > maxExpertIdx) maxExpertIdx = idx
    }
    if (/shared_expert/i.test(t.key)) hasSharedExpert = true
    if (/(?:^|\.)lm_head\.weight$/i.test(t.key)) hasLmHead = true
    if (/(?:^|\.)(?:embed_tokens|word_embeddings|wte|shared)\.weight$/i.test(t.key)) hasEmbed = true
    if (/(?:q_norm|k_norm|q_layernorm|k_layernorm)\.weight$/i.test(t.key)) hasQkNorm = true
    if (/(?:self_attn\.(?:q_proj|k_proj|v_proj)|c_attn)\.bias$/i.test(t.key)) hasAttnBias = true
  }

  const routedExperts =
    maxExpertIdx >= 0
      ? maxExpertIdx + 1
      : numVal(textCfg, 'n_routed_experts', 'num_local_experts', 'num_experts')
  const cfgTopK = numVal(textCfg, 'num_experts_per_tok', 'top_k', 'moe_k')
  const topK = cfgTopK ?? (routedExperts ? (routedExperts >= 128 ? 8 : routedExperts >= 32 ? 4 : 2) : undefined)
  const topKProvenance: ProvenanceTag | undefined = cfgTopK ? 'config_json' : topK ? 'inferred' : undefined

  const qkNopeHeadDim = numVal(textCfg, 'qk_nope_head_dim')
  const qkRopeHeadDim = numVal(textCfg, 'qk_rope_head_dim')
  const kvLoraRank = numVal(textCfg, 'kv_lora_rank') ?? (kvAShape && qkRopeHeadDim ? kvAShape[0] - qkRopeHeadDim : kvAShape ? Math.max(1, kvAShape[0] - 64) : undefined)
  const qLoraRank = numVal(textCfg, 'q_lora_rank') ?? qAShape?.[0]

  let totalVerifiedParams: number | null = null
  for (const t of schedule.allTensors) {
    if (QUANT_SCALE_KEY_RE.test(t.key)) continue
    if (t.numel && t.numel > 0) {
      totalVerifiedParams = (totalVerifiedParams ?? 0) + t.numel
    }
  }

  const tiedEmbeddings =
    typeof textCfg?.tie_word_embeddings === 'boolean'
      ? textCfg.tie_word_embeddings
      : hasEmbed && schedule.allTensors.length > 0 && !hasLmHead

  return {
    hiddenSize,
    hiddenProvenance,
    vocabSize,
    vocabProvenance,
    numLayers,
    numLayersProvenance,
    numAttentionHeads,
    headsProvenance,
    numKvHeads,
    kvHeadsProvenance,
    headDim,
    headDimProvenance,
    intermediateSize,
    intermediateProvenance,
    moeIntermediateSize: moeGateShape?.[0] ?? numVal(textCfg, 'moe_intermediate_size'),
    sharedExpertIntermediateSize: sharedGateShape?.[0] ?? numVal(textCfg, 'shared_expert_intermediate_size'),
    routedExperts,
    sharedExperts: numVal(textCfg, 'n_shared_experts', 'num_shared_experts') ?? (hasSharedExpert ? 1 : undefined),
    topK,
    topKProvenance,
    qLoraRank,
    kvLoraRank,
    qkNopeHeadDim,
    qkRopeHeadDim,
    vHeadDim: numVal(textCfg, 'v_head_dim'),
    qkvFused: Boolean(qkvFusedShape),
    gateUpFused: Boolean(gateUpFusedShape),
    hasQkNorm,
    hasAttnBias,
    tiedEmbeddings,
    isQuantizedFp8: schedule.quantizedScaleKeys.length > 0,
    totalVerifiedParams,
    estimatedParams: null,
  }
}
