import { describe, expect, it } from 'vitest'
import { validateCuratedModelRecord, validateStoryboardIR, validateSubFamilyRecipe } from './ir'
import { buildDeclarativeClassicalManifest, buildManifestFromIndexJson, loadSafeTensorsManifest } from './safetensors'
import { resolveFromManifestAsync } from './resolver'
import { storyboardToFlowStages, storyboardToStageNarrations } from './explainer'
import { adaptModelGraphIR } from '../renderer'
import { ALL_BUILTIN_TRAITS } from '../traits'
import { SUBFAMILY_MATCH_INDEX, loadSubFamilyDomain } from '../subfamilies'
import { CATALOG_OVERRIDE_LOADERS, CATALOG_SEARCH_LIST, FEATURED_EXAMPLES, loadCuratedModelRecord } from '../catalog'

function buildSingleHeaderBuffer(headerObj: Record<string, unknown>): ArrayBuffer {
  const jsonBytes = new TextEncoder().encode(JSON.stringify(headerObj))
  const buf = new ArrayBuffer(8 + jsonBytes.byteLength)
  const view = new DataView(buf)
  view.setBigUint64(0, BigInt(jsonBytes.byteLength), true)
  new Uint8Array(buf, 8).set(jsonBytes)
  return buf
}

describe('Phase 4–7 Gate: 66 Traits, Multi-Subfolder SafeTensors, 268 Sub-Families & Sparse Overrides', () => {
  it('registers all 66 Atomic Traits including 27 non-text domain traits with quantitative insights & no filler', () => {
    expect(ALL_BUILTIN_TRAITS.length).toBe(66)
    const cats = new Set(ALL_BUILTIN_TRAITS.map(t => t.category))
    expect(cats.has('vision_video')).toBe(true)
    expect(cats.has('audio_signal')).toBe(true)
    expect(cats.has('graph_spatial')).toBe(true)
    expect(cats.has('structured_science')).toBe(true)

    for (const tr of ALL_BUILTIN_TRAITS) {
      const dummyCtx = {
        slotId: 'test_slot',
        prefix: 't0.',
        matchedTensors: {},
        allLayerTensors: [],
        manifest: { source: 'index_json' as const, weightMap: {} },
        topology: {
          globalTensors: [],
          layerGroups: [],
          layerCount: 1,
          variantMap: [],
          layerPrefixes: [],
          layerTensorsByIndex: {},
          allTensors: [],
          quantizedScaleKeys: [],
        },
      }
      const metrics = tr.computeInsights ? tr.computeInsights(dummyCtx) : tr.extractMetrics(dummyCtx)
      for (const v of Object.values(metrics)) {
        if (typeof v === 'number') expect(Number.isNaN(v)).toBe(false)
      }
      const beats = tr.buildExplanationBeats(dummyCtx)
      expect(beats.length).toBeGreaterThan(0)
      expect(beats[0].narration).not.toMatch(/^This layer applies/i)
      if (tr.importanceWeight >= 2 && tr.category !== 'heads' && tr.category !== 'position') {
        expect(beats[0].insightCallout?.length ?? 0).toBeGreaterThan(10)
      }
    }
  })

  it('loads multi-component Diffusers repos (model_index.json) and classical_ml fallback cleanly', async () => {
    const tfHeader = buildSingleHeaderBuffer({
      'time_embed.linear_1.weight': { dtype: 'BF16', shape: [3072, 256], data_offsets: [0, 100] },
      'transformer_blocks.0.attn.to_q.weight': { dtype: 'BF16', shape: [3072, 3072], data_offsets: [100, 200] },
      'transformer_blocks.0.norm1.linear.weight': { dtype: 'BF16', shape: [18432, 3072], data_offsets: [200, 300] },
      'proj_out.weight': { dtype: 'BF16', shape: [64, 3072], data_offsets: [300, 400] },
    })
    const vaeHeader = buildSingleHeaderBuffer({
      'encoder.conv_in.weight': { dtype: 'BF16', shape: [128, 3, 3, 3], data_offsets: [0, 100] },
      'decoder.conv_out.weight': { dtype: 'BF16', shape: [3, 128, 3, 3], data_offsets: [100, 200] },
    })

    const mockFetch: typeof fetch = async (input, init) => {
      const url = String(input)
      if (url.endsWith('/model_index.json')) {
        return new Response(
          JSON.stringify({ _class_name: 'FluxPipeline', transformer: ['diffusers', 'FluxTransformer2DModel'], vae: ['diffusers', 'AutoencoderKL'] }),
          { status: 200 }
        )
      }
      if (url.includes('/transformer/diffusion_pytorch_model.safetensors')) {
        const range = (init?.headers as Record<string, string>)?.Range
        return new Response(range === 'bytes=0-7' ? tfHeader.slice(0, 8) : tfHeader.slice(8), { status: 206 })
      }
      if (url.includes('/vae/diffusion_pytorch_model.safetensors')) {
        const range = (init?.headers as Record<string, string>)?.Range
        return new Response(range === 'bytes=0-7' ? vaeHeader.slice(0, 8) : vaeHeader.slice(8), { status: 206 })
      }
      return new Response('Not Found', { status: 404 })
    }

    const manifest = await loadSafeTensorsManifest({ repoId: 'black-forest-labs/FLUX.1-dev', fetchFn: mockFetch })
    expect(manifest.source).toBe('multi_component_index')
    expect(Object.keys(manifest.weightMap)).toContain('transformer.transformer_blocks.0.attn.to_q.weight')
    expect(Object.keys(manifest.weightMap)).toContain('vae.decoder.conv_out.weight')

    const res = await resolveFromManifestAsync({ repoId: 'black-forest-labs/FLUX.1-dev', manifest })
    expect(res.status).toBe('resolved')
    if (res.status === 'resolved') {
      const adapted = adaptModelGraphIR({ graph: res.graph, storyboard: res.storyboard, topology: res.topology, manifest })
      expect(adapted.spec.subfamilyGraph).toBeTruthy()
      const svg = adapted.renderSvg({ preset: 2 })
      expect(svg).toContain('<svg')
      expect(svg).not.toContain('NaN')
    }

    const clsManifest = buildDeclarativeClassicalManifest('scikit-learn/gradient-boosting', 'classical_ml.xgboost_gbdt')
    expect(clsManifest.source).toBe('declarative_classical')
    const clsRes = await resolveFromManifestAsync({ repoId: 'scikit-learn/gradient-boosting', manifest: clsManifest })
    expect(clsRes.status).toBe('resolved')
  })

  it('validates all 268 migrated sub-families across 18 lazy domain shards', async () => {
    expect(SUBFAMILY_MATCH_INDEX.length).toBe(268)
    const domains = Array.from(new Set(SUBFAMILY_MATCH_INDEX.map(e => e.familyId)))
    expect(domains.length).toBe(18)

    let loadedTotal = 0
    for (const dom of domains) {
      const list = await loadSubFamilyDomain(dom)
      for (const rec of list) {
        expect(validateSubFamilyRecipe(rec).ok, `invalid recipe ${rec.id}`).toBe(true)
        loadedTotal++
      }
    }
    expect(loadedTotal).toBe(268)
  })

  it('validates sparse flagship overrides and lazy loaders without metadata stubs', async () => {
    const overrideIds = Object.keys(CATALOG_OVERRIDE_LOADERS)
    expect(overrideIds.length).toBeGreaterThanOrEqual(6)
    expect(CATALOG_SEARCH_LIST.length).toBeGreaterThanOrEqual(overrideIds.length)
    expect(FEATURED_EXAMPLES.length).toBeGreaterThanOrEqual(8)

    for (const overrideId of overrideIds) {
      const rec = await CATALOG_OVERRIDE_LOADERS[overrideId]()
      expect(validateCuratedModelRecord(rec).ok, `invalid override ${overrideId}`).toBe(true)
      const patchCount = (rec.graphPatches?.length ?? 0) + (rec.explanationPatches?.length ?? 0)
      expect(patchCount, `empty stub in ${overrideId}`).toBeGreaterThanOrEqual(1)
    }

    const hit = await loadCuratedModelRecord('2Noise/ChatTTS')
    expect(hit?.extendsSubFamily).toBe('audio.flow_diffusion_tts')
    expect(hit?.explanationPatches?.length).toBeGreaterThan(0)
  })

  it('compiles 4-stage StoryboardIR cleanly for non-text Audio & Vision domains and syncs 2D + 3D Stage3D', async () => {
    const audioManifest = buildManifestFromIndexJson(
      {
        weight_map: {
          'encoder.conv1.weight': 'model.safetensors',
          'encoder.layers.0.self_attn.q_proj.weight': 'model.safetensors',
          'encoder.layers.0.conv_module.depthwise_conv.weight': 'model.safetensors',
          'quantizer.rvq.layers.0.codebook.weight': 'model.safetensors',
          'proj_out.weight': 'model.safetensors',
        },
      },
      '2Noise/ChatTTS'
    )
    audioManifest.tensorMeta = {
      'encoder.conv1.weight': { shape: [512, 80, 3], dtype: 'BF16' },
      'encoder.layers.0.self_attn.q_proj.weight': { shape: [512, 512], dtype: 'BF16' },
      'encoder.layers.0.conv_module.depthwise_conv.weight': { shape: [512, 1, 31], dtype: 'BF16' },
      'quantizer.rvq.layers.0.codebook.weight': { shape: [1024, 512], dtype: 'BF16' },
      'proj_out.weight': { shape: [80, 512], dtype: 'BF16' },
    }

    const res = await resolveFromManifestAsync({ repoId: '2Noise/ChatTTS', manifest: audioManifest })
    expect(res.status).toBe('resolved')
    if (res.status === 'resolved') {
      expect(validateStoryboardIR(res.storyboard, new Set(res.graph.nodes.map(n => n.id)), new Set(res.graph.edges.map(e => e.id))).ok).toBe(true)
      const stages = storyboardToFlowStages(res.storyboard, res.graph)
      const narrs = storyboardToStageNarrations(res.storyboard, res.graph)
      expect(stages.length).toBe(res.storyboard.beats.length)
      expect(narrs.length).toBe(res.storyboard.beats.length)

      const adapted = adaptModelGraphIR({ graph: res.graph, storyboard: res.storyboard, topology: res.topology, manifest: audioManifest })
      expect(adapted.spec.subfamilyGraph?.nodes.some(n => Boolean(n.callout))).toBe(true)
      const exports4 = adapted.exportAll4Modes({ preset: 2 })
      for (const mode of ['workspace', 'preset1', 'preset2', 'preset3'] as const) {
        expect(exports4[mode].svg).toContain('<svg')
        expect(exports4[mode].svg).not.toContain('NaN')
        expect(exports4[mode].layout.allNodes.size).toBeGreaterThan(0)
      }
    }
  })
})
