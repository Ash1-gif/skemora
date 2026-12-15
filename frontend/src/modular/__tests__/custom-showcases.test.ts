import { beforeAll, describe, expect, it } from 'vitest'
import {
  compileModelScene,
  createEvidenceFromFixtures,
  getAllCatalogSubfamilies,
  loadModelEvidence,
  preloadAllShowcases,
  preloadAllSubfamilies,
} from '../index'
import { SHOWCASE_INDEX } from '../custom/index.generated'

describe('Milestone 5 CI Gate: Sparse Level-3 Flagship Showcases', () => {
  beforeAll(async () => {
    await preloadAllSubfamilies()
    await preloadAllShowcases()
  })

  it('enforces No-Empty-Stubs gate on every showcase module', async () => {
    const validSubIds = new Set(getAllCatalogSubfamilies().map(s => s.id))
    const seenRepos = new Set<string>()
    const showcases = await preloadAllShowcases()
    expect(showcases.length).toBe(SHOWCASE_INDEX.length)
    expect(showcases.length).toBeGreaterThanOrEqual(9)

    for (const sc of showcases) {
      expect(validSubIds.has(sc.subfamilyId), `invalid subfamilyId '${sc.subfamilyId}' on '${sc.id}'`).toBe(true)
      expect(sc.architectureSummary.length).toBeGreaterThan(20)
      expect(sc.distinctiveMechanisms.length).toBeGreaterThanOrEqual(2)
      const hasRealValue =
        Boolean(sc.stageOverrides && Object.keys(sc.stageOverrides).length > 0) ||
        Boolean(sc.narrationOverrides && Object.keys(sc.narrationOverrides).length > 0) ||
        Boolean(sc.customBuild) ||
        Boolean(sc.liveExplanationFocus && sc.liveExplanationFocus.length > 10)
      expect(hasRealValue, `showcase '${sc.id}' must add non-trivial mechanics/editorial value`).toBe(true)
      for (const r of sc.repoIds) {
        const low = r.toLowerCase()
        expect(seenRepos.has(low), `duplicate repoId '${r}'`).toBe(false)
        seenRepos.add(low)
      }
    }
  })

  it('applies FLUX.1-dev innerBlocks, stageOverrides & bespoke narration cleanly', () => {
    const ev = createEvidenceFromFixtures({
      repoId: 'black-forest-labs/FLUX.1-dev',
      modelIndex: { _class_name: 'FluxPipeline' },
      subConfigs: {
        transformer: { num_layers: 19, num_single_layers: 38, attention_head_dim: 128, num_attention_heads: 24 },
      },
    })
    const scene = compileModelScene(ev)
    expect(scene.curationLevel).toBe('custom')
    expect(scene.detection.customShowcaseId).toBe('flux-1-dev')
    const mmditNode = scene.archSpec.subfamilyGraph?.nodes.find(n => n.id === 'mmdit_joint')
    expect(mmditNode?.label).toContain('19 Dual + 38 Single MMDiT')
    expect(mmditNode?.subModules.length).toBeGreaterThanOrEqual(6)

    const tl = scene.buildFlowTimeline({ prompt: 'astronaut', preset: 3, selectedLayer: 0, selectedVisionLayer: 0 })
    const jointStage = tl.find(s => s.id.startsWith('flow_mmdit_joint'))!
    const nar = scene.narrateStage(jointStage, { tokens: ['astronaut'], grid: null, layer: 0, visionLayer: 0 })
    expect(nar.headline).toContain('FLUX.1 Dev')
  })

  it('routes 2Noise/ChatTTS cleanly to audio_cascade (never mislabeled as LLM)', () => {
    const ev = createEvidenceFromFixtures({
      repoId: '2Noise/ChatTTS',
      rawConfig: {
        model_type: 'llama',
        hidden_size: 768,
        num_hidden_layers: 20,
        num_attention_heads: 12,
        vocab_size: 4096,
      },
      weightMap: {
        'gpt.model.layers.0.self_attn.q_proj.weight': 'model.safetensors',
        'dvae.encoder.conv.weight': 'model.safetensors',
        'vocos.head.out.weight': 'model.safetensors',
      },
    })
    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('audio_cascade')
    expect(scene.detection.domainFamily).toBe('audio')
    expect(scene.detection.subfamilyId).toBe('audio.flow_diffusion_tts')
    expect(scene.detection.customShowcaseId).toBe('chattts')
  })

  it('loads model_index.json and subConfigs even when root model.safetensors.index.json is present', async () => {
    const mockFetch: typeof fetch = async (input: RequestInfo | URL) => {
      const url = String(input)
      const jsonResp = (data: unknown, status = 200) =>
        new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } })
      if (url.endsWith('/raw/main/config.json')) {
        return new Response('Not Found', { status: 404 })
      }
      if (url.endsWith('/raw/main/model.safetensors.index.json')) {
        return jsonResp({
          metadata: { total_size: 48000000000 },
          weight_map: {
            'transformer.transformer_blocks.0.attn.to_q.weight': 'shard-0.safetensors',
            'vae.encoder.conv_in.weight': 'shard-0.safetensors',
          },
        })
      }
      if (url.endsWith('/raw/main/model_index.json')) {
        return jsonResp({
          _class_name: 'FluxPipeline',
          transformer: ['diffusers', 'FluxTransformer2DModel'],
          vae: ['diffusers', 'AutoencoderKL'],
        })
      }
      if (url.endsWith('/raw/main/transformer/config.json')) {
        return jsonResp({
          _class_name: 'FluxTransformer2DModel',
          num_layers: 19,
          num_single_layers: 38,
          attention_head_dim: 128,
          num_attention_heads: 24,
        })
      }
      return new Response('Not Found', { status: 404 })
    }

    const ev = await loadModelEvidence('black-forest-labs/FLUX.1-dev', {
      fetchFn: mockFetch,
      maxProbeShards: 0,
    })
    expect(ev.modelIndex?._class_name).toBe('FluxPipeline')
    expect(ev.subConfigs.transformer?.num_layers).toBe(19)

    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('diffusion_dit')
    expect(scene.archSpec.architecture).toBe('FluxPipeline')
    expect(scene.archSpec.hidden_size).toBe(3072)
    expect(scene.archSpec.num_layers).toBe(19)
  })
})
