/**
 * SafeTensors Manifest Loader & Smart Representative Shard Probe (`src/core/safetensors/manifest-loader.ts`).
 * Reads `model.safetensors.index.json` or falls back to single-shard `model.safetensors` 8-byte Range header,
 * with optional 1–3 minimal shard probes covering embeddings, each unique heterogeneous layer variant, and head.
 */
import type { SafeTensorsManifest, TensorShapeMeta, TensorTopology } from '../ir'
import { parseTensorTopology } from './topology-parser'

const HEADER_LIMIT_BYTES = 16 * 1024 * 1024

export function parseSafeTensorsHeaderLength(bytes8: Uint8Array): number {
  if (bytes8.byteLength < 8) {
    throw new Error('SafeTensors header prefix requires at least 8 bytes')
  }
  const dv = new DataView(bytes8.buffer, bytes8.byteOffset, 8)
  const low = dv.getUint32(0, true)
  const high = dv.getUint32(4, true)
  const len = low + high * 2 ** 32
  if (!Number.isFinite(len) || len <= 0 || len > HEADER_LIMIT_BYTES) {
    throw new Error(`Invalid SafeTensors header length: ${len}`)
  }
  return len
}

export function extractMetaFromSafeTensorsHeader(
  headerObj: Record<string, any>
): Record<string, TensorShapeMeta> {
  const out: Record<string, TensorShapeMeta> = {}
  for (const [k, v] of Object.entries(headerObj)) {
    if (k === '__metadata__' || !v || typeof v !== 'object') continue
    const shape = Array.isArray(v.shape) ? v.shape.map((d: unknown) => Number(d)) : []
    const dtype = typeof v.dtype === 'string' ? v.dtype : 'unknown'
    out[k] = { shape, dtype }
  }
  return out
}

export function parseSingleSafeTensorsBuffer(
  buffer: ArrayBuffer | Uint8Array,
  modelId?: string,
  shardName = 'model.safetensors'
): SafeTensorsManifest {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer)
  const headerLen = parseSafeTensorsHeaderLength(bytes.subarray(0, 8))
  if (bytes.byteLength < 8 + headerLen) {
    throw new Error(`Truncated SafeTensors header buffer: expected ${8 + headerLen} bytes`)
  }
  const jsonStr = new TextDecoder('utf-8').decode(bytes.subarray(8, 8 + headerLen))
  const parsed = JSON.parse(jsonStr) as Record<string, any>
  const tensorMeta = extractMetaFromSafeTensorsHeader(parsed)
  const weightMap: Record<string, string> = {}
  for (const k of Object.keys(tensorMeta)) {
    weightMap[k] = shardName
  }
  return {
    modelId,
    source: 'single_header',
    weightMap,
    tensorMeta,
    probedShards: [shardName],
  }
}

export function buildManifestFromIndexJson(
  indexJson: { metadata?: { total_size?: number | string }; weight_map?: Record<string, string> },
  modelId?: string
): SafeTensorsManifest {
  const weightMap = indexJson.weight_map ?? {}
  const rawTotal = indexJson.metadata?.total_size
  const totalSizeBytes =
    typeof rawTotal === 'number'
      ? rawTotal
      : typeof rawTotal === 'string' && /^\d+$/.test(rawTotal)
        ? Number(rawTotal)
        : undefined
  return {
    modelId,
    source: 'index_json',
    weightMap,
    totalSizeBytes,
  }
}

/**
 * Selects up to `maxShards` minimal shard filenames covering embedding, one representative layer
 * per heterogeneous `LayerGroupCluster`, and final LM/output head.
 */
export function selectMinimalProbeShards(
  _manifest: SafeTensorsManifest,
  topology: TensorTopology,
  maxShards = 3
): string[] {
  const picked: string[] = []
  const addShard = (s?: string) => {
    if (!s || picked.includes(s) || picked.length >= maxShards) return
    picked.push(s)
  }

  const embedRec = topology.globalTensors.find(t => /(?:embed_tokens|wte|word_embeddings|patch_embed)/i.test(t.key))
  addShard(embedRec?.shard)

  for (const grp of topology.layerGroups) {
    const repIdx = grp.layerIndices[0]
    const repRecs = topology.layerTensorsByIndex[repIdx] ?? []
    const core = repRecs.find(t => /(?:q_proj|k_proj|gate_proj|linear_attn|kv_a_proj_with_mqa)/i.test(t.relativeKey)) ?? repRecs[0]
    addShard(core?.shard)
  }

  const headRec = topology.globalTensors.find(t => /(?:lm_head|proj_out|classifier)/i.test(t.key))
  addShard(headRec?.shard)
  return picked
}

export async function fetchShardHeaderMeta(
  url: string,
  fetchFn: typeof fetch = fetch
): Promise<Record<string, TensorShapeMeta>> {
  const headRes = await fetchFn(url, { headers: { Range: 'bytes=0-7' } })
  if (!headRes.ok) {
    throw new Error(`HTTP ${headRes.status} probing SafeTensors header at ${url}`)
  }
  const prefix = new Uint8Array(await headRes.arrayBuffer())
  const headerLen = parseSafeTensorsHeaderLength(prefix)
  const jsonRes = await fetchFn(url, { headers: { Range: `bytes=8-${8 + headerLen - 1}` } })
  if (!jsonRes.ok) {
    throw new Error(`HTTP ${jsonRes.status} reading SafeTensors JSON header at ${url}`)
  }
  const text = await jsonRes.text()
  return extractMetaFromSafeTensorsHeader(JSON.parse(text))
}

export interface LoadManifestInput {
  modelId?: string
  repoId?: string
  revision?: string
  indexJson?: { metadata?: { total_size?: number | string }; weight_map?: Record<string, string> }
  singleHeaderBuffer?: ArrayBuffer | Uint8Array
  probeShards?: boolean
  maxProbeShards?: number
  fetchFn?: typeof fetch
}

export async function loadSafeTensorsManifest(input: LoadManifestInput): Promise<SafeTensorsManifest> {
  const repoId = input.repoId ?? input.modelId
  const rev = input.revision ?? 'main'
  const fetchFn = input.fetchFn ?? fetch

  if (input.singleHeaderBuffer) {
    return parseSingleSafeTensorsBuffer(input.singleHeaderBuffer, repoId)
  }

  let manifest: SafeTensorsManifest
  if (input.indexJson) {
    manifest = buildManifestFromIndexJson(input.indexJson, repoId)
  } else if (repoId) {
    const baseUrl = `https://huggingface.co/${repoId}/resolve/${rev}`
    const idxRes = await fetchFn(`https://huggingface.co/${repoId}/raw/${rev}/model.safetensors.index.json`)
    if (idxRes.ok) {
      const idxJson = await idxRes.json()
      manifest = buildManifestFromIndexJson(idxJson, repoId)
    } else {
      const headerMeta = await fetchShardHeaderMeta(`${baseUrl}/model.safetensors`, fetchFn)
      const weightMap: Record<string, string> = {}
      for (const k of Object.keys(headerMeta)) weightMap[k] = 'model.safetensors'
      manifest = {
        modelId: repoId,
        source: 'single_header',
        weightMap,
        tensorMeta: headerMeta,
        probedShards: ['model.safetensors'],
      }
      return manifest
    }
  } else {
    throw new Error('loadSafeTensorsManifest requires repoId, indexJson, or singleHeaderBuffer')
  }

  // Optional Smart Representative Shard Probe (1–3 minimal shards)
  if (input.probeShards !== false && repoId && manifest.source === 'index_json') {
    const topo = parseTensorTopology(manifest)
    const shards = selectMinimalProbeShards(manifest, topo, input.maxProbeShards ?? 3)
    if (shards.length > 0) {
      const mergedMeta: Record<string, TensorShapeMeta> = { ...(manifest.tensorMeta ?? {}) }
      const probed: string[] = []
      await Promise.all(
        shards.map(async shard => {
          try {
            const url = `https://huggingface.co/${repoId}/resolve/${rev}/${shard}`
            const meta = await fetchShardHeaderMeta(url, fetchFn)
            Object.assign(mergedMeta, meta)
            probed.push(shard)
          } catch {
            // Gracefully stay in keys-only mode when Range probe is blocked/offline
          }
        })
      )
      if (Object.keys(mergedMeta).length > 0) {
        manifest = { ...manifest, tensorMeta: mergedMeta, probedShards: probed }
      }
    }
  }

  return manifest
}
