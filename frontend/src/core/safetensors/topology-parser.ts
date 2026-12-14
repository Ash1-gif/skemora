/**
 * Deterministic SafeTensors Structural Topology Parser (`src/core/safetensors/topology-parser.ts`).
 * Parses `weightMap` (+ optional `tensorMeta`) directly into global tensors, detected layer prefixes,
 * and heterogeneous `LayerGroupCluster[]` using normalized relative key fingerprints.
 */
import type {
  LayerGroupCluster,
  SafeTensorsManifest,
  TensorRecord,
  TensorTopology,
} from '../ir'

const DEFAULT_LAYER_KEY_RE =
  /^((?:[A-Za-z0-9_]+\.)*?(?:layers|h|block|blocks|encoder\.layer|decoder\.layer|transformer_blocks|single_transformer_blocks|double_blocks|single_blocks|joint_blocks|down_blocks|up_blocks|mid_blocks|resnets|attentions|transformer_layers|conformer_layers|decoder_blocks|encoder_blocks|stages))\.(\d+)\.(.+)$/

const QUANT_SCALE_KEY_RE =
  /(?:^|\.)(?:weight_scale(?:_inv)?|scale_inv|input_scale|activation_scale|weight_amax|amax|qzeros)$/i

function numelOf(shape?: number[]): number | null {
  if (!shape || shape.length === 0) return null
  return shape.reduce((acc, d) => acc * (Number.isFinite(d) && d > 0 ? d : 1), 1)
}

function normalizeFingerprintKey(relKey: string): string {
  // Collapse numbered expert slots and scale suffixes so layers with identical topology share one cluster
  return relKey
    .replace(/\.experts\.\d+\./g, '.experts.{e}.')
    .replace(/\.(?:weight_scale_inv|weight_scale|scale_inv|input_scale|activation_scale|weight_amax|amax|qzeros)$/i, '.{quant_scale}')
}

function formatIndexRanges(indices: number[]): string {
  if (indices.length === 0) return ''
  const sorted = [...indices].sort((a, b) => a - b)
  const parts: string[] = []
  let start = sorted[0]
  let end = sorted[0]
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === end + 1) {
      end = sorted[i]
    } else {
      parts.push(start === end ? `${start}` : `${start}-${end}`)
      start = sorted[i]
      end = sorted[i]
    }
  }
  parts.push(start === end ? `${start}` : `${start}-${end}`)
  return parts.join(', ')
}

function inferClusterLabel(relKeys: string[], indices: number[]): string {
  const joined = relKeys.join(' | ').toLowerCase()
  const mixer = joined.includes('linear_attn')
    ? 'Gated DeltaNet'
    : joined.includes('a_log')
      ? 'SSM / Mamba'
      : joined.includes('kv_a_proj_with_mqa')
        ? 'MLA Attention'
        : joined.includes('img_attn') || joined.includes('txt_attn') || joined.includes('double_blocks')
          ? 'Dual-Stream MM-DiT'
          : joined.includes('single_blocks') || joined.includes('single_transformer_blocks')
            ? 'Single-Stream DiT'
            : joined.includes('conformer') || joined.includes('depthwise_conv')
              ? 'Conformer Block'
              : joined.includes('q_norm')
                ? 'Attention + QK-Norm'
                : joined.includes('self_attn') || joined.includes('q_proj')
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
  // RVQ / VQ codec codebook banks stay global so audio_rvq_codec claims all codebooks cleanly
  if (/(?:^|\.)(?:quantizer|rvq|vq)\.layers\.\d+\./i.test(key)) {
    return null
  }
  for (const re of customMatchers) {
    const m = re.exec(key)
    if (m) {
      const idx = Number(m[1] ?? m[2])
      if (Number.isFinite(idx)) {
        const prefix = key.slice(0, key.indexOf(`.${idx}.`))
        const rel = key.slice(prefix.length + String(idx).length + 2)
        if (prefix && rel) return { prefix, layerIndex: idx, relativeKey: rel }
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

export function parseTensorTopology(
  manifest: SafeTensorsManifest,
  customLayerPrefixPatterns: string[] = []
): TensorTopology {
  const customMatchers = customLayerPrefixPatterns.map(p => new RegExp(p))
  const allTensors: TensorRecord[] = []
  const globalTensors: TensorRecord[] = []
  const layerTensorsByIndex: Record<number, TensorRecord[]> = {}
  const prefixSet = new Set<string>()
  const samplePrefixByLayer = new Map<number, string>()
  const quantizedScaleKeys: string[] = []

  const entries = Object.entries(manifest.weightMap).sort(([a], [b]) => a.localeCompare(b))
  for (const [key, shard] of entries) {
    const meta = manifest.tensorMeta?.[key]
    if (QUANT_SCALE_KEY_RE.test(key)) quantizedScaleKeys.push(key)

    const matched = matchLayerKey(key, customMatchers)
    if (matched) {
      prefixSet.add(matched.prefix)
      if (!samplePrefixByLayer.has(matched.layerIndex)) {
        samplePrefixByLayer.set(matched.layerIndex, matched.prefix)
      }
      const rec: TensorRecord = {
        key,
        relativeKey: matched.relativeKey,
        shard,
        shape: meta?.shape,
        dtype: meta?.dtype,
        numel: numelOf(meta?.shape),
        layerIndex: matched.layerIndex,
      }
      allTensors.push(rec)
      if (!layerTensorsByIndex[matched.layerIndex]) {
        layerTensorsByIndex[matched.layerIndex] = []
      }
      layerTensorsByIndex[matched.layerIndex].push(rec)
    } else {
      const rec: TensorRecord = {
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

  // Cluster layers by normalized relative-key fingerprint (order-preserving by first occurrence)
  const groupByFp = new Map<string, LayerGroupCluster>()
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

  const layerGroups = Array.from(groupByFp.values())
  for (const grp of layerGroups) {
    grp.inferredLabel = inferClusterLabel(grp.relativeKeys, grp.layerIndices)
  }

  return {
    globalTensors,
    layerGroups,
    layerCount,
    variantMap,
    layerPrefixes: Array.from(prefixSet),
    layerTensorsByIndex,
    allTensors,
    quantizedScaleKeys,
  }
}
