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
  allowClassicalFallback?: boolean
}

const SKIP_MODEL_INDEX_KEYS = new Set([
  '_class_name',
  '_diffusers_version',
  '_name_or_path',
  'scheduler',
  'tokenizer',
  'tokenizer_2',
  'tokenizer_3',
  'feature_extractor',
  'image_processor',
  'safety_checker',
])

export function buildDeclarativeClassicalManifest(
  repoId: string,
  estimatorHint = 'tree_ensemble'
): SafeTensorsManifest {
  const safeSlug = estimatorHint.toLowerCase().replace(/[^a-z0-9_]+/g, '_')
  return {
    modelId: repoId,
    source: 'declarative_classical',
    weightMap: {
      [`classical.${safeSlug}.splits`]: 'declarative_classical',
      'classical.feature_importances': 'declarative_classical',
      'classical.estimator.coef': 'declarative_classical',
    },
  }
}

async function tryLoadSubfolderComponent(
  baseRaw: string,
  baseResolve: string,
  compName: string,
  fetchFn: typeof fetch,
  probeShards: boolean
): Promise<{ weightMap: Record<string, string>; tensorMeta: Record<string, TensorShapeMeta>; totalSizeBytes: number; probed: string[] } | null> {
  const idxNames = ['model.safetensors.index.json', 'diffusion_pytorch_model.safetensors.index.json']
  for (const idxFile of idxNames) {
    try {
      const r = await fetchFn(`${baseRaw}/${compName}/${idxFile}`)
      if (r.ok) {
        const j = await r.json()
        if (j?.weight_map && typeof j.weight_map === 'object') {
          const weightMap: Record<string, string> = {}
          for (const [k, shard] of Object.entries(j.weight_map as Record<string, string>)) {
            weightMap[`${compName}.${k}`] = `${compName}/${shard}`
          }
          const tensorMeta: Record<string, TensorShapeMeta> = {}
          const probed: string[] = []
          if (probeShards) {
            const firstShard = Object.values(j.weight_map as Record<string, string>)[0]
            if (firstShard) {
              try {
                const rawMeta = await fetchShardHeaderMeta(`${baseResolve}/${compName}/${firstShard}`, fetchFn)
                for (const [tk, tv] of Object.entries(rawMeta)) tensorMeta[`${compName}.${tk}`] = tv
                probed.push(`${compName}/${firstShard}`)
              } catch {
                // remain keys-only for this component
              }
            }
          }
          const size = Number(j.metadata?.total_size)
          return {
            weightMap,
            tensorMeta,
            totalSizeBytes: Number.isFinite(size) && size > 0 ? size : 0,
            probed,
          }
        }
      }
    } catch {
      // try next index filename
    }
  }

  const singleNames = ['diffusion_pytorch_model.safetensors', 'model.safetensors']
  for (const file of singleNames) {
    try {
      const rawMeta = await fetchShardHeaderMeta(`${baseResolve}/${compName}/${file}`, fetchFn)
      const weightMap: Record<string, string> = {}
      const tensorMeta: Record<string, TensorShapeMeta> = {}
      for (const [tk, tv] of Object.entries(rawMeta)) {
        weightMap[`${compName}.${tk}`] = `${compName}/${file}`
        tensorMeta[`${compName}.${tk}`] = tv
      }
      if (Object.keys(weightMap).length > 0) {
        return {
          weightMap,
          tensorMeta,
          totalSizeBytes: 0,
          probed: [`${compName}/${file}`],
        }
      }
    } catch {
      // try next single shard filename
    }
  }
  return null
}

async function tryLoadMultiComponentRepo(
  repoId: string,
  rev: string,
  fetchFn: typeof fetch,
  probeShards: boolean
): Promise<SafeTensorsManifest | null> {
  const baseRaw = `https://huggingface.co/${repoId}/raw/${rev}`
  const baseResolve = `https://huggingface.co/${repoId}/resolve/${rev}`

  const [miOutcome, modOutcome] = await Promise.allSettled([
    fetchFn(`${baseRaw}/model_index.json`),
    fetchFn(`${baseRaw}/modules.json`),
  ])

  const componentFolders: string[] = []
  if (miOutcome.status === 'fulfilled' && miOutcome.value.ok) {
    try {
      const mi = (await miOutcome.value.json()) as Record<string, unknown>
      const looksLikeDiffusersIndex =
        mi &&
        typeof mi === 'object' &&
        !Array.isArray(mi) &&
        ('_class_name' in mi || '_diffusers_version' in mi)
      if (looksLikeDiffusersIndex) {
        for (const [key, val] of Object.entries(mi)) {
          if (SKIP_MODEL_INDEX_KEYS.has(key) || val == null) continue
          if (Array.isArray(val) && val.some(Boolean)) componentFolders.push(key)
        }
      }
    } catch {
      // ignore invalid JSON
    }
  }

  if (componentFolders.length === 0 && modOutcome.status === 'fulfilled' && modOutcome.value.ok) {
    try {
      const mods = (await modOutcome.value.json()) as Array<{ path?: string }>
      if (Array.isArray(mods)) {
        for (const m of mods) {
          if (typeof m?.path === 'string' && m.path.trim() && !componentFolders.includes(m.path.trim())) {
            componentFolders.push(m.path.trim())
          }
        }
      }
    } catch {
      // ignore invalid JSON
    }
  }

  if (componentFolders.length === 0) return null

  const loaded = await Promise.all(
    componentFolders.map(c => tryLoadSubfolderComponent(baseRaw, baseResolve, c, fetchFn, probeShards))
  )

  const weightMap: Record<string, string> = {}
  const tensorMeta: Record<string, TensorShapeMeta> = {}
  const probedShards: string[] = []
  let totalSizeBytes = 0

  for (const part of loaded) {
    if (!part) continue
    Object.assign(weightMap, part.weightMap)
    Object.assign(tensorMeta, part.tensorMeta)
    totalSizeBytes += part.totalSizeBytes
    probedShards.push(...part.probed)
  }

  if (Object.keys(weightMap).length === 0) return null

  return {
    modelId: repoId,
    source: 'multi_component_index',
    weightMap,
    ...(totalSizeBytes > 0 ? { totalSizeBytes } : {}),
    ...(Object.keys(tensorMeta).length > 0 ? { tensorMeta } : {}),
    ...(probedShards.length > 0 ? { probedShards } : {}),
  }
}

export async function loadSafeTensorsManifest(input: LoadManifestInput): Promise<SafeTensorsManifest> {
  const repoId = input.repoId ?? input.modelId
  const rev = input.revision ?? 'main'
  const fetchFn = input.fetchFn ?? fetch
  const shouldProbe = input.probeShards !== false

  if (input.singleHeaderBuffer) {
    return parseSingleSafeTensorsBuffer(input.singleHeaderBuffer, repoId)
  }

  let manifest: SafeTensorsManifest | null = null
  if (input.indexJson) {
    manifest = buildManifestFromIndexJson(input.indexJson, repoId)
  } else if (repoId) {
    const baseUrl = `https://huggingface.co/${repoId}/resolve/${rev}`
    const idxRes = await fetchFn(`https://huggingface.co/${repoId}/raw/${rev}/model.safetensors.index.json`)
    if (idxRes.status === 401 || idxRes.status === 403) {
      throw new Error(`HTTP ${idxRes.status} accessing SafeTensors index for '${repoId}'`)
    }
    if (idxRes.ok) {
      const idxJson = await idxRes.json()
      if (idxJson && typeof idxJson === 'object' && idxJson.weight_map && Object.keys(idxJson.weight_map).length > 0) {
        manifest = buildManifestFromIndexJson(idxJson, repoId)
      }
    }
    if (!manifest) {
      // Check multi-component pipeline repos and single-shard header in parallel
      const [multiOutcome, shardOutcome] = await Promise.allSettled([
        tryLoadMultiComponentRepo(repoId, rev, fetchFn, shouldProbe),
        fetchShardHeaderMeta(`${baseUrl}/model.safetensors`, fetchFn),
      ])

      if (multiOutcome.status === 'fulfilled' && multiOutcome.value && Object.keys(multiOutcome.value.weightMap).length > 0) {
        return multiOutcome.value
      }

      if (shardOutcome.status === 'fulfilled' && Object.keys(shardOutcome.value).length > 0) {
        const headerMeta = shardOutcome.value
        const weightMap: Record<string, string> = {}
        for (const k of Object.keys(headerMeta)) weightMap[k] = 'model.safetensors'
        return {
          modelId: repoId,
          source: 'single_header',
          weightMap,
          tensorMeta: headerMeta,
          probedShards: ['model.safetensors'],
        }
      }

      if (input.allowClassicalFallback) {
        return buildDeclarativeClassicalManifest(repoId)
      }
      if (shardOutcome.status === 'rejected') {
        throw shardOutcome.reason
      }
      throw new Error(`No non-empty SafeTensors manifest or header found for '${repoId}'`)
    }
  } else {
    throw new Error('loadSafeTensorsManifest requires repoId, indexJson, or singleHeaderBuffer')
  }

  // Optional Smart Representative Shard Probe (1–3 minimal shards)
  if (shouldProbe && repoId && manifest.source === 'index_json') {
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
