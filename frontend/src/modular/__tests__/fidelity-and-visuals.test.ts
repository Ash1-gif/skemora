import { beforeAll, describe, expect, it } from 'vitest'
import { compileModelScene, createEvidenceFromFixtures, preloadAllShowcases, preloadAllSubfamilies } from '../index'
import type { WorkspaceState } from '../../engine/semantic/types'

describe('Milestone 5 CI Gate: Hard Invariants, Fidelity & Multi-Column Visuals', () => {
  beforeAll(async () => {
    await preloadAllSubfamilies()
    await preloadAllShowcases()
  })

  it('preserves multi-column Vision/DiT/UNet layouts (never flattened into 5-node vertical spines)', () => {
    const fluxEv = createEvidenceFromFixtures({
      repoId: 'black-forest-labs/FLUX.1-dev',
      modelIndex: {
        _class_name: 'FluxPipeline',
        transformer: ['diffusers', 'FluxTransformer2DModel'],
        vae: ['diffusers', 'AutoencoderKL'],
        text_encoder: ['transformers', 'CLIPTextModel'],
        text_encoder_2: ['transformers', 'T5EncoderModel'],
      },
      subConfigs: {
        transformer: {
          num_layers: 19,
          num_single_layers: 38,
          attention_head_dim: 128,
          num_attention_heads: 24,
        },
        vae: { latent_channels: 16, block_out_channels: [128, 256, 512, 512] },
      },
      weightMap: {
        'transformer.double_blocks.0.img_attn.qkv.weight': 't.safetensors',
        'transformer.single_blocks.0.linear1.weight': 't.safetensors',
        'vae.decoder.conv_out.weight': 'v.safetensors',
      },
    })
    const fluxScene = compileModelScene(fluxEv)
    expect(fluxScene.detection.archetypeId).toBe('diffusion_dit')
    const st: WorkspaceState = {
      preset: 3,
      expandedIds: new Set(),
      collapsedIds: new Set(),
      selectedLayer: 0,
      selectedVisionLayer: 0,
      activeStage: 'all',
      selectedNodeId: null,
      focusedNodeId: null,
    }
    const fluxLayout = fluxScene.computeLayout(st)
    const xCoords = new Set(Array.from(fluxLayout.allNodes.values()).map(n => Math.round(n.x)))
    expect(xCoords.size).toBeGreaterThanOrEqual(2)
    expect(fluxScene.archSpec.subfamilyGraph?.customLeftCallouts?.length).toBeGreaterThanOrEqual(2)
    expect(fluxScene.archSpec.subfamilyGraph?.customRightCallouts?.length).toBeGreaterThanOrEqual(1)
    expect(fluxScene.archSpec.vae_downsample_factor).toBe(8)
    const fluxSvg = fluxScene.renderSvg(st)
    expect(fluxSvg).toContain('16-Ch Flow VAE')
    expect(fluxSvg).toContain('19 Dual + 38 Single DiT')
    const mod0 = fluxLayout.allNodes.get('mmdit_joint__mod_0')
    expect(mod0?.sublabel).toBe('gamma_1, beta_1, alpha_1')
    expect(mod0?.badge).toBe('NORM')
  })

  it('extracts logit_softcapping and computes dynamic VAE downsample factor (4x vs 8x)', () => {
    const gemmaEv = createEvidenceFromFixtures({
      repoId: 'google/gemma-2-9b-it',
      rawConfig: {
        model_type: 'gemma2',
        architectures: ['Gemma2ForCausalLM'],
        hidden_size: 3584,
        num_hidden_layers: 42,
        num_attention_heads: 16,
        num_key_value_heads: 8,
        head_dim: 256,
        intermediate_size: 14336,
        vocab_size: 256000,
        attn_logit_softcapping: 50.0,
        final_logit_softcapping: 30.0,
      },
    })
    const gemmaScene = compileModelScene(gemmaEv)
    expect(gemmaScene.archSpec.attention.attn_logit_softcapping).toBe(50.0)
    expect(gemmaScene.archSpec.final_logit_softcapping).toBe(30.0)
    const tl = gemmaScene.buildFlowTimeline({ prompt: 'Hello', preset: 3, selectedLayer: 0, selectedVisionLayer: 0 })
    const softmaxStage = tl.find(s => s.id === 'attn_scores_softmax')!
    const softmaxNar = gemmaScene.narrateStage(softmaxStage, { tokens: ['Hello'], grid: null, layer: 0, visionLayer: 0 })
    expect(JSON.stringify(softmaxNar)).toContain('50')

    const vae4xEv = createEvidenceFromFixtures({
      repoId: 'custom/sd-tiny-vae4x',
      modelIndex: {
        _class_name: 'StableDiffusionPipeline',
        unet: ['diffusers', 'UNet2DConditionModel'],
        vae: ['diffusers', 'AutoencoderKL'],
      },
      subConfigs: {
        unet: { block_out_channels: [128, 256, 512] },
        vae: { block_out_channels: [64, 128, 256] },
      },
    })
    const vae4xScene = compileModelScene(vae4xEv)
    expect(vae4xScene.archSpec.vae_downsample_factor).toBe(4)
    const vae4xTimeline = vae4xScene.buildFlowTimeline({ prompt: 'cat', preset: 3, selectedLayer: 0, selectedVisionLayer: 0 })
    const hasH4 = vae4xTimeline.some(s => s.tensorShape.includes('H/4') || s.formula.includes('H/4'))
    expect(hasH4).toBe(true)
  })

  it('keeps single CompiledModelScene consistent across Layer switches, Focus Mode & 4-mode export', () => {
    const wm: Record<string, string> = {
      'model.embed_tokens.weight': 's1',
      'lm_head.weight': 's3',
    }
    for (let i = 0; i < 3; i++) {
      wm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's1'
      wm[`model.layers.${i}.mlp.gate_proj.weight`] = 's1'
    }
    for (let i = 3; i < 6; i++) {
      wm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's2'
      wm[`model.layers.${i}.mlp.experts.0.gate_proj.weight`] = 's2'
      wm[`model.layers.${i}.mlp.experts.255.gate_proj.weight`] = 's2'
      wm[`model.layers.${i}.mlp.shared_experts.gate_proj.weight`] = 's2'
    }
    const ev = createEvidenceFromFixtures({
      repoId: 'deepseek-ai/DeepSeek-V3',
      rawConfig: {
        model_type: 'deepseek_v3',
        hidden_size: 7168,
        num_hidden_layers: 61,
        num_attention_heads: 128,
        num_key_value_heads: 128,
        kv_lora_rank: 512,
        q_lora_rank: 1536,
        qk_nope_head_dim: 128,
        qk_rope_head_dim: 64,
        v_head_dim: 128,
        n_routed_experts: 256,
        num_experts_per_tok: 8,
        n_shared_experts: 1,
        first_k_dense_replace: 3,
        intermediate_size: 18432,
        moe_intermediate_size: 2048,
        vocab_size: 129280,
      },
      weightMap: wm,
      tensorMeta: {
        'model.layers.3.mlp.experts.0.gate_proj.weight_scale_inv': { dtype: 'F32', shape: [16, 56] },
      },
    })
    const scene = compileModelScene(ev)
    expect(scene.archSpec.quantization?.method).toBe('fp8')

    // Layer 0 (dense warmup) vs Layer 3 (256-expert MoE)
    const treeL0 = scene.buildSemanticTreeForLayer(0)
    const treeL3 = scene.buildSemanticTreeForLayer(3)
    expect(JSON.stringify(treeL0)).not.toContain('layer_3_moe')
    expect(JSON.stringify(treeL3)).toContain('layer_3_moe')

    // 4-mode export
    const exports4 = scene.exportAll4Modes({ selectedLayer: 3, focusedNodeId: 'layer_3_attn' })
    expect(exports4.workspace.svg).toContain('<svg')
    expect(exports4.preset1.svg.length).toBeLessThan(exports4.preset3.svg.length)
    expect(exports4.preset2.svg).toContain('<svg')
    expect(exports4.preset3.svg).toContain('<svg')
  })

  it('covers every one of the 13 ComponentStepVisuals visualKind values across domains', () => {
    const expectedKinds = new Set([
      'adaln_mod',
      'vae_reparam',
      'vae_spatial',
      'denoising_loop',
      'unet_skip',
      'ssm_scan',
      'waveform_spec',
      'rvq_codebook',
      'graph_mp',
      'tree_ensemble',
      'world_rollout',
      'spatial_3d',
      'conv_scan',
    ])
    const sampleModels: Array<{ repoId: string; cfg: Record<string, any>; modelIndex?: Record<string, any> }> = [
      { repoId: 'stabilityai/stable-diffusion-xl-base-1.0', cfg: { _class_name: 'StableDiffusionXLPipeline' }, modelIndex: { _class_name: 'StableDiffusionXLPipeline' } },
      { repoId: 'black-forest-labs/FLUX.1-dev', cfg: { _class_name: 'FluxPipeline' }, modelIndex: { _class_name: 'FluxPipeline' } },
      { repoId: 'state-spaces/mamba-2.8b-hf', cfg: { model_type: 'mamba', hidden_size: 2560, num_hidden_layers: 64 } },
      { repoId: 'facebook/encodec_24khz', cfg: { model_type: 'encodec', hidden_size: 128, num_hidden_layers: 4 } },
      { repoId: 'clefourrier/graphormer-base', cfg: { model_type: 'graphormer', hidden_size: 768, num_hidden_layers: 12 } },
      { repoId: 'demo/xgboost', cfg: { model_type: 'xgboost', library_name: 'xgboost', n_estimators: 100 } },
      { repoId: 'facebook/vjepa2-vitl', cfg: { model_type: 'vjepa2', hidden_size: 1024, num_hidden_layers: 24 } },
      { repoId: 'physical-intelligence/pi05-base', cfg: { model_type: 'pi05', hidden_size: 1024, num_hidden_layers: 18, chunk_size: 50 } },
      { repoId: 'microsoft/TRELLIS-image-large', cfg: { model_type: 'trellis', hidden_size: 768, num_hidden_layers: 12 } },
    ]
    const seen = new Set<string>()
    for (const m of sampleModels) {
      const ev = createEvidenceFromFixtures({
        repoId: m.repoId,
        rawConfig: m.cfg,
        modelIndex: m.modelIndex ?? null,
      })
      const scene = compileModelScene(ev)
      const tl = scene.buildFlowTimeline({ prompt: 'test', preset: 3, selectedLayer: 0, selectedVisionLayer: 0 })
      for (const s of tl) {
        if (s.richMeta?.visualKind) seen.add(s.richMeta.visualKind)
      }
    }
    for (const k of expectedKinds) {
      expect(seen.has(k), `missing visualKind '${k}' in live FlowStage richMeta`).toBe(true)
    }
  })
})
