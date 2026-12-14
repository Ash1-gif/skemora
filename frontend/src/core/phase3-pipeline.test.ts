import { describe, expect, it } from 'vitest'
import {
  buildManifestFromIndexJson,
  loadSafeTensorsManifest,
  parseSafeTensorsHeaderLength,
  parseSingleSafeTensorsBuffer,
  parseTensorTopology,
  selectMinimalProbeShards,
} from './safetensors'
import { applyExplanationPatches, applyGraphPatches, compileModelFromManifest } from './compiler'
import { resolveFromManifest } from './resolver'
import { adaptModelGraphIR } from '../renderer'
import { getFamilyBlueprint } from '../families'
import type { SafeTensorsManifest } from './ir'

function buildSingleHeaderBuffer(headerObj: Record<string, unknown>): ArrayBuffer {
  const jsonBytes = new TextEncoder().encode(JSON.stringify(headerObj))
  const buf = new ArrayBuffer(8 + jsonBytes.byteLength)
  const view = new DataView(buf)
  view.setBigUint64(0, BigInt(jsonBytes.byteLength), true)
  new Uint8Array(buf, 8).set(jsonBytes)
  return buf
}

function makeQwen25Manifest(withShapes: boolean): SafeTensorsManifest {
  const wm: Record<string, string> = {
    'model.embed_tokens.weight': 'model.safetensors',
    'model.norm.weight': 'model.safetensors',
  }
  const meta: Record<string, { shape: number[]; dtype: string }> = {
    'model.embed_tokens.weight': { shape: [151936, 1536], dtype: 'BF16' },
    'model.norm.weight': { shape: [1536], dtype: 'BF16' },
  }
  for (let i = 0; i < 28; i++) {
    const p = `model.layers.${i}`
    const keys: Array<[string, number[]]> = [
      ['input_layernorm.weight', [1536]],
      ['post_attention_layernorm.weight', [1536]],
      ['self_attn.q_proj.weight', [1536, 1536]],
      ['self_attn.q_proj.bias', [1536]],
      ['self_attn.k_proj.weight', [256, 1536]],
      ['self_attn.k_proj.bias', [256]],
      ['self_attn.v_proj.weight', [256, 1536]],
      ['self_attn.v_proj.bias', [256]],
      ['self_attn.o_proj.weight', [1536, 1536]],
      ['mlp.gate_proj.weight', [8960, 1536]],
      ['mlp.up_proj.weight', [8960, 1536]],
      ['mlp.down_proj.weight', [1536, 8960]],
    ]
    for (const [k, shape] of keys) {
      wm[`${p}.${k}`] = 'model.safetensors'
      meta[`${p}.${k}`] = { shape, dtype: 'BF16' }
    }
  }
  const manifest = buildManifestFromIndexJson(
    { weight_map: wm, metadata: { total_size: 3_087_000_000 } },
    'Qwen/Qwen2.5-1.5B-Instruct'
  )
  manifest.source = 'single_header'
  if (withShapes) manifest.tensorMeta = meta
  return manifest
}

function makeSmolLm2Manifest(withShapes: boolean): SafeTensorsManifest {
  const wm: Record<string, string> = {
    'model.embed_tokens.weight': 'model.safetensors',
    'model.norm.weight': 'model.safetensors',
  }
  const meta: Record<string, { shape: number[]; dtype: string }> = {
    'model.embed_tokens.weight': { shape: [49152, 2048], dtype: 'BF16' },
    'model.norm.weight': { shape: [2048], dtype: 'BF16' },
  }
  for (let i = 0; i < 24; i++) {
    const p = `model.layers.${i}`
    const keys: Array<[string, number[]]> = [
      ['input_layernorm.weight', [2048]],
      ['post_attention_layernorm.weight', [2048]],
      ['self_attn.q_proj.weight', [2048, 2048]],
      ['self_attn.k_proj.weight', [2048, 2048]],
      ['self_attn.v_proj.weight', [2048, 2048]],
      ['self_attn.o_proj.weight', [2048, 2048]],
      ['mlp.gate_proj.weight', [8192, 2048]],
      ['mlp.up_proj.weight', [8192, 2048]],
      ['mlp.down_proj.weight', [2048, 8192]],
    ]
    for (const [k, shape] of keys) {
      wm[`${p}.${k}`] = 'model.safetensors'
      meta[`${p}.${k}`] = { shape, dtype: 'BF16' }
    }
  }
  const manifest = buildManifestFromIndexJson(
    { weight_map: wm, metadata: { total_size: 3_420_000_000 } },
    'HuggingFaceTB/SmolLM2-1.7B'
  )
  if (withShapes) manifest.tensorMeta = meta
  return manifest
}

function makeDeepSeekV3Manifest(withShapes: boolean): SafeTensorsManifest {
  const wm: Record<string, string> = {
    'model.embed_tokens.weight': 'model-00001-of-00163.safetensors',
    'model.norm.weight': 'model-00162-of-00163.safetensors',
    'lm_head.weight': 'model-00162-of-00163.safetensors',
  }
  const meta: Record<string, { shape: number[]; dtype: string }> = {
    'model.embed_tokens.weight': { shape: [129280, 7168], dtype: 'BF16' },
    'model.norm.weight': { shape: [7168], dtype: 'BF16' },
    'lm_head.weight': { shape: [129280, 7168], dtype: 'BF16' },
  }
  // Layers 0..2: dense warmup with MLA + FP8 scales
  for (let i = 0; i < 3; i++) {
    const p = `model.layers.${i}`
    const shard = 'model-00001-of-00163.safetensors'
    const keys: Array<[string, number[], string]> = [
      ['input_layernorm.weight', [7168], 'BF16'],
      ['post_attention_layernorm.weight', [7168], 'BF16'],
      ['self_attn.q_a_proj.weight', [1536, 7168], 'F8_E4M3'],
      ['self_attn.q_b_proj.weight', [24576, 1536], 'F8_E4M3'],
      ['self_attn.kv_a_proj_with_mqa.weight', [576, 7168], 'F8_E4M3'],
      ['self_attn.kv_b_proj.weight', [32768, 512], 'F8_E4M3'],
      ['self_attn.o_proj.weight', [7168, 16384], 'F8_E4M3'],
      ['self_attn.o_proj.weight_scale_inv', [56, 128], 'F32'],
      ['mlp.gate_proj.weight', [18432, 7168], 'F8_E4M3'],
      ['mlp.up_proj.weight', [18432, 7168], 'F8_E4M3'],
      ['mlp.down_proj.weight', [7168, 18432], 'F8_E4M3'],
    ]
    for (const [k, shape, dtype] of keys) {
      wm[`${p}.${k}`] = shard
      meta[`${p}.${k}`] = { shape, dtype }
    }
  }
  // Layers 3..15 (representative MoE backbone layers 3..60 behavior in fast fixture + test)
  for (let i = 3; i < 16; i++) {
    const p = `model.layers.${i}`
    const shard = 'model-00010-of-00163.safetensors'
    const keys: Array<[string, number[], string]> = [
      ['input_layernorm.weight', [7168], 'BF16'],
      ['post_attention_layernorm.weight', [7168], 'BF16'],
      ['self_attn.q_a_proj.weight', [1536, 7168], 'F8_E4M3'],
      ['self_attn.q_b_proj.weight', [24576, 1536], 'F8_E4M3'],
      ['self_attn.kv_a_proj_with_mqa.weight', [576, 7168], 'F8_E4M3'],
      ['self_attn.kv_b_proj.weight', [32768, 512], 'F8_E4M3'],
      ['self_attn.o_proj.weight', [7168, 16384], 'F8_E4M3'],
      ['mlp.gate.weight', [256, 7168], 'BF16'],
      ['mlp.gate.e_score_correction_bias', [256], 'F32'],
      ['mlp.shared_experts.gate_proj.weight', [2048, 7168], 'F8_E4M3'],
      ['mlp.shared_experts.up_proj.weight', [2048, 7168], 'F8_E4M3'],
      ['mlp.shared_experts.down_proj.weight', [7168, 2048], 'F8_E4M3'],
    ]
    for (const e of [0, 1, 255]) {
      keys.push(
        [`mlp.experts.${e}.gate_proj.weight`, [2048, 7168], 'F8_E4M3'],
        [`mlp.experts.${e}.up_proj.weight`, [2048, 7168], 'F8_E4M3'],
        [`mlp.experts.${e}.down_proj.weight`, [7168, 2048], 'F8_E4M3']
      )
    }
    for (const [k, shape, dtype] of keys) {
      wm[`${p}.${k}`] = shard
      meta[`${p}.${k}`] = { shape, dtype }
    }
  }
  // MTP global-style aux tensors
  wm['model.mtp.eh_proj.weight'] = 'model-00163-of-00163.safetensors'
  meta['model.mtp.eh_proj.weight'] = { shape: [7168, 14336], dtype: 'BF16' }

  const manifest = buildManifestFromIndexJson(
    { weight_map: wm, metadata: { total_size: 671_000_000_000 } },
    'deepseek-ai/DeepSeek-V3'
  )
  if (withShapes) manifest.tensorMeta = meta
  return manifest
}

function makeQwen3MoeManifest(withShapes: boolean): SafeTensorsManifest {
  const wm: Record<string, string> = {
    'model.embed_tokens.weight': 'model-00001-of-00016.safetensors',
    'model.norm.weight': 'model-00016-of-00016.safetensors',
    'lm_head.weight': 'model-00016-of-00016.safetensors',
  }
  const meta: Record<string, { shape: number[]; dtype: string }> = {
    'model.embed_tokens.weight': { shape: [151936, 2048], dtype: 'BF16' },
    'model.norm.weight': { shape: [2048], dtype: 'BF16' },
    'lm_head.weight': { shape: [151936, 2048], dtype: 'BF16' },
  }
  for (let i = 0; i < 48; i++) {
    const p = `model.layers.${i}`
    const shard = i < 24 ? 'model-00002-of-00016.safetensors' : 'model-00015-of-00016.safetensors'
    const keys: Array<[string, number[]]> = [
      ['input_layernorm.weight', [2048]],
      ['post_attention_layernorm.weight', [2048]],
      ['self_attn.q_proj.weight', [4096, 2048]],
      ['self_attn.k_proj.weight', [512, 2048]],
      ['self_attn.v_proj.weight', [512, 2048]],
      ['self_attn.o_proj.weight', [2048, 4096]],
      ['self_attn.q_norm.weight', [128]],
      ['self_attn.k_norm.weight', [128]],
      ['mlp.gate.weight', [128, 2048]],
    ]
    for (const e of [0, 1, 127]) {
      keys.push(
        [`mlp.experts.${e}.gate_proj.weight`, [768, 2048]],
        [`mlp.experts.${e}.up_proj.weight`, [768, 2048]],
        [`mlp.experts.${e}.down_proj.weight`, [2048, 768]]
      )
    }
    for (const [k, shape] of keys) {
      wm[`${p}.${k}`] = shard
      meta[`${p}.${k}`] = { shape, dtype: 'BF16' }
    }
  }
  const manifest = buildManifestFromIndexJson(
    { weight_map: wm, metadata: { total_size: 61_000_000_000 } },
    'Qwen/Qwen3-30B-A3B'
  )
  if (withShapes) manifest.tensorMeta = meta
  return manifest
}

describe('Phase 3 Pipeline: SafeTensors Loader, Patch Engine, Bounded Resolver & Renderer Adapter', () => {
  it('parses single-shard binary SafeTensors header and falls back cleanly when index.json returns 404', async () => {
    const headerBuf = buildSingleHeaderBuffer({
      __metadata__: { format: 'pt' },
      'model.embed_tokens.weight': { dtype: 'BF16', shape: [32000, 1024], data_offsets: [0, 65536000] },
      'model.layers.0.self_attn.q_proj.weight': { dtype: 'BF16', shape: [1024, 1024], data_offsets: [65536000, 67633152] },
    })

    expect(parseSafeTensorsHeaderLength(new Uint8Array(headerBuf))).toBe(headerBuf.byteLength - 8)
    const singleManifest = parseSingleSafeTensorsBuffer(headerBuf, 'test/single-shard')
    expect(singleManifest.source).toBe('single_header')
    expect(singleManifest.tensorMeta?.['model.embed_tokens.weight'].shape).toEqual([32000, 1024])

    const mockFetch: typeof fetch = async (input, init) => {
      const url = String(input)
      if (url.endsWith('model.safetensors.index.json')) {
        return new Response('Not Found', { status: 404 })
      }
      if (url.endsWith('model.safetensors')) {
        const range = (init?.headers as Record<string, string>)?.Range
        if (range === 'bytes=0-7') {
          return new Response(headerBuf.slice(0, 8), { status: 206 })
        }
        return new Response(headerBuf.slice(8), { status: 206 })
      }
      return new Response('Unexpected URL', { status: 500 })
    }

    const loaded = await loadSafeTensorsManifest({ repoId: 'test/single-shard', fetchFn: mockFetch })
    expect(loaded.source).toBe('single_header')
    expect(Object.keys(loaded.weightMap)).toContain('model.layers.0.self_attn.q_proj.weight')

    const dsManifest = makeDeepSeekV3Manifest(false)
    const dsTopo = parseTensorTopology(dsManifest)
    const shards = selectMinimalProbeShards(dsManifest, dsTopo, 4)
    expect(shards.length).toBeGreaterThanOrEqual(2)
    expect(shards.length).toBeLessThanOrEqual(4)
  })

  it('applies Layer-3 graphPatches and explanationPatches deterministically and throws loudly on invalid targets', () => {
    const manifest = makeSmolLm2Manifest(true)
    const topo = parseTensorTopology(manifest)
    const fam = getFamilyBlueprint('text')!
    const compiled = compileModelFromManifest({
      modelId: 'test/smol',
      manifest,
      topology: topo,
      family: fam,
    })

    const patched = applyGraphPatches(compiled.graph, [
      { op: 'annotateNode', targetNodeId: 'v0.attention', badge: 'Verified Custom Badge' },
    ])
    expect(patched.nodes.find(n => n.id === 'v0.attention')?.badges).toContain('Verified Custom Badge')

    expect(() =>
      applyGraphPatches(compiled.graph, [
        { op: 'annotateNode', targetNodeId: 'nonexistent.node.xyz', badge: 'bad' },
      ])
    ).toThrow(/does not exist/)

    const sb = applyExplanationPatches(compiled.storyboard, [
      { op: 'removeBeat', beatId: 'macro.output' },
    ])
    expect(sb.beats.some(b => b.id === 'macro.output')).toBe(false)

    expect(() =>
      applyExplanationPatches(compiled.storyboard, [{ op: 'replaceBeat', beatId: 'missing.beat', patch: { title: 'x' } }])
    ).toThrow(/does not exist/)
  })

  it('resolves all 4 showcase models in keys-only and keys+shapes modes with >=95% coverage and intact 4-mode SVG + Inspector + Layer Selector', () => {
    const showcaseCases = [
      { repoId: 'Qwen/Qwen2.5-1.5B-Instruct', build: makeQwen25Manifest, expectedLayers: 28, expectedAttn: 'GQA' },
      { repoId: 'HuggingFaceTB/SmolLM2-1.7B', build: makeSmolLm2Manifest, expectedLayers: 24, expectedAttn: 'MHA' },
      { repoId: 'deepseek-ai/DeepSeek-V3', build: makeDeepSeekV3Manifest, expectedLayers: 16, expectedAttn: 'MLA' },
      { repoId: 'Qwen/Qwen3-30B-A3B', build: makeQwen3MoeManifest, expectedLayers: 48, expectedAttn: 'GQA' },
    ] as const

    for (const withShapes of [false, true]) {
      for (const tc of showcaseCases) {
        const manifest = tc.build(withShapes)
        const res = resolveFromManifest({ repoId: tc.repoId, manifest })

        expect(res.status, `${tc.repoId} (withShapes=${withShapes})`).toBe('resolved')
        if (res.status !== 'resolved') continue

        expect(res.resolutionKind).toBe('curated')
        expect(res.graph.tensorCoveragePct, `${tc.repoId} coverage`).toBeGreaterThanOrEqual(95)
        expect(res.graph.metrics.numLayers).toBe(tc.expectedLayers)
        expect(Number.isNaN(res.graph.metrics.totalParams ?? 0)).toBe(false)
        expect(Number.isNaN(res.graph.metrics.activeParams ?? 0)).toBe(false)

        const adapted = adaptModelGraphIR({
          graph: res.graph,
          storyboard: res.storyboard,
          topology: res.topology,
          manifest,
        })

        expect(adapted.spec.attention.kind).toBe(
          tc.repoId === 'HuggingFaceTB/SmolLM2-1.7B' && !withShapes ? 'GQA' : tc.expectedAttn
        )
        expect(adapted.tensors.length).toBe(Object.keys(manifest.weightMap).length)
        expect(adapted.layerOptions.length).toBe(tc.expectedLayers)
        expect(adapted.walkthroughSteps.length).toBeGreaterThanOrEqual(3)

        // Focus Mode + Presets 1/2/3 + 4-mode SVG Export
        const exports4 = adapted.exportAll4Modes({ focusedNodeId: 'layer_0_attention' })
        for (const mode of ['workspace', 'preset1', 'preset2', 'preset3'] as const) {
          expect(exports4[mode].svg).toContain('<svg')
          expect(exports4[mode].svg).toContain('</svg>')
          expect(exports4[mode].svg).not.toContain('NaN')
        }
      }
    }
  })

  it('routes DeepSeek-V3 heterogeneous dense+MoE layer selector labels and Qwen3 QK-Norm cleanly', () => {
    const dsManifest = makeDeepSeekV3Manifest(true)
    const dsRes = resolveFromManifest({ repoId: 'deepseek-ai/DeepSeek-V3', manifest: dsManifest })
    expect(dsRes.status).toBe('resolved')
    if (dsRes.status === 'resolved') {
      expect(dsRes.graph.variants.length).toBe(2)
      expect(dsRes.graph.metrics.routedExperts).toBe(256)
      expect(dsRes.graph.metrics.sharedExperts).toBe(1)
      expect(dsRes.graph.metrics.isQuantizedFp8).toBe(true)

      const adapted = adaptModelGraphIR({ graph: dsRes.graph, storyboard: dsRes.storyboard, topology: dsRes.topology, manifest: dsManifest })
      expect(adapted.layerOptions[0].label).toContain('MLA')
      expect(adapted.layerOptions[3].label).toContain('MoE')
      expect(adapted.spec.moe?.dense_layers).toBe(3)
    }

    const q3Manifest = makeQwen3MoeManifest(true)
    const q3Res = resolveFromManifest({ repoId: 'Qwen/Qwen3-30B-A3B', manifest: q3Manifest })
    expect(q3Res.status).toBe('resolved')
    if (q3Res.status === 'resolved') {
      expect(q3Res.graph.metrics.routedExperts).toBe(128)
      const adapted = adaptModelGraphIR({ graph: q3Res.graph, storyboard: q3Res.storyboard, topology: q3Res.topology, manifest: q3Manifest })
      expect(adapted.spec.attention.qk_norm).toBe(true)
      expect(adapted.spec.attention.attention_bias).toBe(false)
    }
  })

  it('returns bounded UnsupportedModelState cleanly for out-of-catalog non-neural or empty manifests', () => {
    const exoticManifest = buildManifestFromIndexJson(
      {
        weight_map: {
          'xgboost.tree_0.split_thresholds': 'trees.safetensors',
          'xgboost.tree_0.leaf_values': 'trees.safetensors',
          'custom_lut.color_palette': 'trees.safetensors',
        },
      },
      'community/exotic-tabular-lut'
    )

    const exoticRes = resolveFromManifest({ repoId: 'community/exotic-tabular-lut', manifest: exoticManifest })
    expect(exoticRes.status).toBe('unsupported')
    if (exoticRes.status === 'unsupported') {
      expect(exoticRes.tensorSummary.totalTensors).toBe(3)
      expect(exoticRes.detectedLayerCount).toBe(0)
      expect(exoticRes.sampleKeys.length).toBe(3)
    }

    const emptyRes = resolveFromManifest({
      repoId: 'community/empty',
      manifest: { source: 'index_json', weightMap: {} },
    })
    expect(emptyRes.status).toBe('unsupported')
  })
})
