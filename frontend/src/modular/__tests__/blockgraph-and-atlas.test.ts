import { beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { clearApiCache } from '../../shared/api/api'
import { parseConfig } from '../../engine/spec'
import { resolveAnimatorFromMotion } from '../../visualization/diagram/atlas/animators'
import { buildVisionPatches } from '../../engine/semantic/flowSimulation'
import {
  compileBlockGraphFromSpec,
  compileModelScene,
  createEvidenceFromFixtures,
  findBlockTower,
  preloadAllShowcases,
  preloadAllSubfamilies,
  preloadAtlasBuilder,
  validateBlockGraphIR,
  type CompiledModelScene,
  type MotionPrimitive,
} from '../index'

const DEFAULT_TOKENS = [
  { text: 'Hello', tokenId: 10 },
  { text: 'world', tokenId: 20 },
]

const VALID_MOTION_PRIMITIVES = new Set<MotionPrimitive>([
  'stream',
  'split_heads',
  'compress_latent',
  'route_topk',
  'adaln_modulate',
  'skip_bridge',
  'ssm_recurrence',
  'cross_attend',
  'patchify',
  'softmax_select',
  'norm_scale',
  'residual_add',
])

function buildBenchmarkScenes(): Array<{
  name: string
  scene: CompiledModelScene
  selectedLayer: number
  isVision?: boolean
}> {
  // 1. Dense Decoder LLM
  const qwenWm: Record<string, string> = {
    'model.embed_tokens.weight': 's1',
    'model.norm.weight': 's1',
  }
  for (let i = 0; i < 2; i++) {
    qwenWm[`model.layers.${i}.self_attn.q_proj.weight`] = 's1'
    qwenWm[`model.layers.${i}.self_attn.k_proj.weight`] = 's1'
    qwenWm[`model.layers.${i}.self_attn.v_proj.weight`] = 's1'
    qwenWm[`model.layers.${i}.self_attn.o_proj.weight`] = 's1'
    qwenWm[`model.layers.${i}.mlp.gate_proj.weight`] = 's1'
    qwenWm[`model.layers.${i}.mlp.up_proj.weight`] = 's1'
    qwenWm[`model.layers.${i}.mlp.down_proj.weight`] = 's1'
  }
  const qwen25 = compileModelScene(
    createEvidenceFromFixtures({
      repoId: 'Qwen/Qwen2.5-1.5B-Instruct',
      rawConfig: {
        model_type: 'qwen2',
        architectures: ['Qwen2ForCausalLM'],
        hidden_size: 1536,
        num_hidden_layers: 28,
        num_attention_heads: 12,
        num_key_value_heads: 2,
        intermediate_size: 8960,
        vocab_size: 151936,
        tie_word_embeddings: true,
      },
      weightMap: qwenWm,
    })
  )

  // 2. Staged MLA + Shared-Routed MoE
  const dsWm: Record<string, string> = {
    'model.embed_tokens.weight': 's1',
    'lm_head.weight': 's3',
  }
  for (let i = 0; i < 3; i++) {
    dsWm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's1'
    dsWm[`model.layers.${i}.mlp.gate_proj.weight`] = 's1'
  }
  for (let i = 3; i < 6; i++) {
    dsWm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's2'
    dsWm[`model.layers.${i}.mlp.experts.0.gate_proj.weight`] = 's2'
    dsWm[`model.layers.${i}.mlp.shared_experts.gate_proj.weight`] = 's2'
  }
  const deepseekV3 = compileModelScene(
    createEvidenceFromFixtures({
      repoId: 'deepseek-ai/DeepSeek-V3',
      rawConfig: {
        model_type: 'deepseek_v3',
        architectures: ['DeepseekV3ForCausalLM'],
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
      weightMap: dsWm,
    })
  )

  // 3. MoE + QK-Norm
  const qwen3Moe = compileModelScene(
    createEvidenceFromFixtures({
      repoId: 'Qwen/Qwen3-30B-A3B',
      rawConfig: {
        model_type: 'qwen3_moe',
        architectures: ['Qwen3MoeForCausalLM'],
        hidden_size: 2048,
        num_hidden_layers: 48,
        num_attention_heads: 32,
        num_key_value_heads: 4,
        head_dim: 128,
        moe_intermediate_size: 768,
        num_experts: 128,
        num_experts_per_tok: 8,
        vocab_size: 151936,
      },
      weightMap: {
        'model.embed_tokens.weight': 's1',
        'model.layers.0.self_attn.q_proj.weight': 's1',
        'model.layers.0.self_attn.q_norm.weight': 's1',
        'model.layers.0.mlp.gate.weight': 's1',
        'model.layers.0.mlp.experts.0.gate_proj.weight': 's1',
        'lm_head.weight': 's2',
      },
    })
  )

  // 4. Hybrid SSM / DeltaNet Cycle
  const hybridWm: Record<string, string> = {
    'model.embed_tokens.weight': 's1',
    'model.norm.weight': 's1',
    'lm_head.weight': 's1',
  }
  for (let i = 0; i < 8; i++) {
    if ((i + 1) % 4 === 0) {
      hybridWm[`model.layers.${i}.self_attn.q_proj.weight`] = 's1'
      hybridWm[`model.layers.${i}.self_attn.o_proj.weight`] = 's1'
    } else {
      hybridWm[`model.layers.${i}.linear_attn.in_proj_qkvz.weight`] = 's1'
      hybridWm[`model.layers.${i}.linear_attn.A_log`] = 's1'
    }
    hybridWm[`model.layers.${i}.mlp.gate_proj.weight`] = 's1'
  }
  const hybridDeltaNet = compileModelScene(
    createEvidenceFromFixtures({
      repoId: 'Qwen/Qwen3-Next-80B-A3B-Instruct',
      rawConfig: {
        model_type: 'qwen3_next',
        architectures: ['Qwen3NextForCausalLM'],
        hidden_size: 2048,
        num_hidden_layers: 8,
        num_attention_heads: 16,
        num_key_value_heads: 2,
        vocab_size: 151936,
      },
      weightMap: hybridWm,
    })
  )

  // 5. Dual-Tower VLM
  const qwenVl = compileModelScene(
    createEvidenceFromFixtures({
      repoId: 'Qwen/Qwen2.5-VL-7B-Instruct',
      rawConfig: {
        model_type: 'qwen2_5_vl',
        architectures: ['Qwen2_5_VLForConditionalGeneration'],
        hidden_size: 3584,
        num_hidden_layers: 28,
        num_attention_heads: 28,
        num_key_value_heads: 4,
        intermediate_size: 18944,
        vocab_size: 152064,
        vision_config: {
          model_type: 'qwen2_5_vl',
          hidden_size: 1280,
          intermediate_size: 3420,
          depth: 32,
          num_heads: 16,
          patch_size: 14,
          spatial_merge_size: 2,
        },
      },
      weightMap: {
        'visual.patch_embed.proj.weight': 's1',
        'visual.merger.mlp.0.weight': 's1',
        'visual.blocks.0.attn.qkv.weight': 's1',
        'model.embed_tokens.weight': 's1',
        'model.layers.0.self_attn.q_proj.weight': 's1',
        'model.layers.0.mlp.gate_proj.weight': 's1',
        'lm_head.weight': 's2',
      },
    })
  )

  // 6. Pure Vision ViT
  const vit = compileModelScene(
    createEvidenceFromFixtures({
      repoId: 'google/vit-base-patch16-224',
      rawConfig: {
        model_type: 'vit',
        architectures: ['ViTForImageClassification'],
        hidden_size: 768,
        num_hidden_layers: 12,
        num_attention_heads: 12,
        intermediate_size: 3072,
        image_size: 224,
        patch_size: 16,
      },
      weightMap: {
        'vit.embeddings.patch_embeddings.projection.weight': 'model.safetensors',
        'vit.encoder.layer.0.attention.attention.query.weight': 'model.safetensors',
        'classifier.weight': 'model.safetensors',
      },
    })
  )

  // 7. Encoder-Decoder T5
  const t5 = compileModelScene(
    createEvidenceFromFixtures({
      repoId: 'google-t5/t5-base',
      rawConfig: {
        model_type: 't5',
        architectures: ['T5ForConditionalGeneration'],
        is_encoder_decoder: true,
        d_model: 768,
        d_ff: 3072,
        d_kv: 64,
        num_layers: 12,
        num_heads: 12,
        vocab_size: 32128,
      },
      weightMap: {
        'shared.weight': 'model.safetensors',
        'encoder.block.0.layer.0.SelfAttention.q.weight': 'model.safetensors',
        'decoder.block.0.layer.0.SelfAttention.q.weight': 'model.safetensors',
        'decoder.block.0.layer.1.EncDecAttention.q.weight': 'model.safetensors',
      },
    })
  )

  // 8. Multi-Branch DiT + VAE
  const flux = compileModelScene(
    createEvidenceFromFixtures({
      repoId: 'black-forest-labs/FLUX.1-dev',
      modelIndex: {
        _class_name: 'FluxPipeline',
        transformer: ['diffusers', 'FluxTransformer2DModel'],
        vae: ['diffusers', 'AutoencoderKL'],
        text_encoder: ['transformers', 'CLIPTextModel'],
      },
      subConfigs: {
        transformer: {
          num_layers: 19,
          num_single_layers: 38,
          num_attention_heads: 24,
          attention_head_dim: 128,
        },
        vae: {
          block_out_channels: [128, 256, 512, 512],
          latent_channels: 16,
        },
      },
      safeTensorsSource: 'multi_component_index',
      weightMap: {
        'transformer.double_blocks.0.img_attn.qkv.weight': 't.safetensors',
        'vae.decoder.conv_out.weight': 'v.safetensors',
      },
    })
  )

  // 9. Hourglass UNet
  const sdxl = compileModelScene(
    createEvidenceFromFixtures({
      repoId: 'stabilityai/stable-diffusion-xl-base-1.0',
      modelIndex: {
        _class_name: 'StableDiffusionXLPipeline',
        unet: ['diffusers', 'UNet2DConditionModel'],
        vae: ['diffusers', 'AutoencoderKL'],
        text_encoder: ['transformers', 'CLIPTextModel'],
      },
      subConfigs: {
        unet: {
          block_out_channels: [320, 640, 1280],
          layers_per_block: 2,
          cross_attention_dim: 2048,
        },
        vae: {
          block_out_channels: [128, 256, 512, 512],
          latent_channels: 4,
        },
      },
      safeTensorsSource: 'multi_component_index',
      weightMap: {
        'unet.down_blocks.0.attentions.0.transformer_blocks.0.attn1.to_q.weight': 'u.safetensors',
        'unet.mid_block.attentions.0.transformer_blocks.0.attn1.to_q.weight': 'u.safetensors',
        'unet.up_blocks.0.attentions.0.transformer_blocks.0.attn1.to_q.weight': 'u.safetensors',
        'vae.decoder.conv_out.weight': 'v.safetensors',
      },
    })
  )

  // 10. Audio Cascade
  const chattts = compileModelScene(
    createEvidenceFromFixtures({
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
  )

  return [
    { name: 'Qwen/Qwen2.5-1.5B-Instruct', scene: qwen25, selectedLayer: 0 },
    { name: 'deepseek-ai/DeepSeek-V3', scene: deepseekV3, selectedLayer: 3 },
    { name: 'Qwen/Qwen3-30B-A3B', scene: qwen3Moe, selectedLayer: 0 },
    { name: 'Qwen/Qwen3-Next-80B-A3B-Instruct', scene: hybridDeltaNet, selectedLayer: 0 },
    { name: 'Qwen/Qwen2.5-VL-7B-Instruct', scene: qwenVl, selectedLayer: 0 },
    { name: 'google/vit-base-patch16-224', scene: vit, selectedLayer: 0, isVision: true },
    { name: 'google-t5/t5-base', scene: t5, selectedLayer: 0 },
    { name: 'black-forest-labs/FLUX.1-dev', scene: flux, selectedLayer: 0 },
    { name: 'stabilityai/stable-diffusion-xl-base-1.0', scene: sdxl, selectedLayer: 0 },
    { name: '2Noise/ChatTTS', scene: chattts, selectedLayer: 0 },
  ]
}

describe('Step 2: Unified BlockGraphIR, Choreography Primitives & 3D Atlas Consolidation', () => {
  beforeAll(async () => {
    await preloadAtlasBuilder()
    await preloadAllSubfamilies()
    await preloadAllShowcases()
  })

  beforeEach(() => {
    clearApiCache()
  })

  it('compiles valid BlockGraphIR across all 10 paradigm benchmarks with domain-accurate towers, columns, and edges', () => {
    const benchmarks = buildBenchmarkScenes()
    expect(benchmarks).toHaveLength(10)

    for (const { name, scene } of benchmarks) {
      const bg = scene.blockGraph
      const check = validateBlockGraphIR(bg)
      expect(check.valid, `${name}: invalid BlockGraphIR -> ${check.errors.join('; ')}`).toBe(true)
      expect(bg.nodes.length, `${name}: expected nodes`).toBeGreaterThanOrEqual(4)
      expect(Object.keys(bg.tensorBindingsByNodeId).length).toBeGreaterThan(0)
      for (const n of bg.nodes) {
        expect(n.ports).toBeDefined()
        expect(Array.isArray(n.ports.in)).toBe(true)
        expect(Array.isArray(n.ports.out)).toBe(true)
      }
    }

    const byName = new Map(benchmarks.map(b => [b.name, b.scene.blockGraph]))

    // Dual-Tower VLM: explicit vision, projector & decoder towers
    const vlmBg = byName.get('Qwen/Qwen2.5-VL-7B-Instruct')!
    expect(findBlockTower(vlmBg, 'vision')).toBeTruthy()
    expect(findBlockTower(vlmBg, 'projector')).toBeTruthy()
    expect(findBlockTower(vlmBg, 'decoder')).toBeTruthy()
    expect(vlmBg.towers.length).toBeGreaterThanOrEqual(3)

    // Encoder-Decoder T5: encoder + decoder towers + cross_attn edge
    const t5Bg = byName.get('google-t5/t5-base')!
    expect(findBlockTower(t5Bg, 'encoder')).toBeTruthy()
    expect(findBlockTower(t5Bg, 'decoder')).toBeTruthy()
    expect(t5Bg.edges.some(e => e.kind === 'cross_attn')).toBe(true)

    // DiT Multi-Branch: preserves left/right columns
    const fluxBg = byName.get('black-forest-labs/FLUX.1-dev')!
    expect(fluxBg.nodes.some(n => n.column === 'left')).toBe(true)
    expect(fluxBg.nodes.some(n => n.column === 'right')).toBe(true)

    // Hourglass UNet: emits skip edges
    const sdxlBg = byName.get('stabilityai/stable-diffusion-xl-base-1.0')!
    expect(sdxlBg.edges.some(e => e.kind === 'skip')).toBe(true)

    // DeepSeek-V3 staged schedule: dense warmup + MoE variant nodes
    const dsBg = byName.get('deepseek-ai/DeepSeek-V3')!
    expect(dsBg.schedule.pattern).toBe('staged_warmup')
    expect(dsBg.nodes.some(n => n.variantIndex !== undefined)).toBe(true)
  })

  it('maintains 100% FlowStage.id and ChoreographyStep.atlasFlowId binding against 3D atlas.flows across all 10 benchmarks', () => {
    const benchmarks = buildBenchmarkScenes()

    for (const { name, scene, selectedLayer, isVision } of benchmarks) {
      const timelineOpts = {
        preset: 3 as const,
        selectedLayer,
        selectedVisionLayer: 0,
        prompt: 'Explain architecture',
      }
      const timeline = scene.buildFlowTimeline(timelineOpts)
      const choreography = scene.buildChoreography(timelineOpts)
      const atlas = scene.buildAtlas({
        tokens: isVision ? [{ text: '[IMG]', tokenId: 0 }] : DEFAULT_TOKENS,
        grid: scene.archSpec.vision ? buildVisionPatches(scene.archSpec) : null,
        depth: 'standard',
        preset: 3,
        selectedLayer,
        selectedVisionLayer: 0,
        blockGraph: scene.blockGraph,
      })

      expect(timeline.length, `${name}: empty timeline`).toBeGreaterThanOrEqual(4)
      expect(choreography.length).toBe(timeline.length)

      for (let i = 0; i < timeline.length; i++) {
        const stage = timeline[i]
        const step = choreography[i]
        expect(atlas.flows.has(stage.id), `${name}: missing atlas flow '${stage.id}'`).toBe(true)
        expect(atlas.flows.has(step.atlasFlowId), `${name}: missing choreography flow '${step.atlasFlowId}'`).toBe(true)
        expect(VALID_MOTION_PRIMITIVES.has(step.motion), `${name}: invalid motion '${step.motion}'`).toBe(true)
        expect(step.commands.length, `${name}: empty SceneCommand[] for '${step.stageId}'`).toBeGreaterThanOrEqual(2)
        expect(resolveAnimatorFromMotion(step.motion)).toBeTruthy()
      }
    }
  })

  it('preserves Florence-2 (4-tower) and Chronos-2 / Chronos-Bolt BlockGraph compilation directly from ArchSpec', () => {
    const florenceSpec = parseConfig(
      {
        model_type: 'florence2',
        architectures: ['Florence2ForConditionalGeneration'],
        projection_dim: 768,
        vision_config: {
          model_type: 'davit',
          dim_embed: [128, 256, 512, 1024],
          depths: [1, 1, 9, 1],
          num_heads: [4, 8, 16, 32],
          patch_size: [7, 3, 3, 3],
          window_size: 12,
        },
        text_config: {
          is_encoder_decoder: true,
          d_model: 768,
          encoder_layers: 6,
          decoder_layers: 6,
          encoder_attention_heads: 12,
          decoder_attention_heads: 12,
          encoder_ffn_dim: 3072,
          decoder_ffn_dim: 3072,
          vocab_size: 51289,
          max_position_embeddings: 1024,
        },
      },
      'microsoft/Florence-2-base'
    )
    const flBg = compileBlockGraphFromSpec(florenceSpec)
    expect(flBg.towers.map(t => t.role)).toEqual(['vision', 'projector', 'encoder', 'decoder'])
    expect(validateBlockGraphIR(flBg).valid).toBe(true)

    const chronos2Spec = parseConfig(
      {
        model_type: 't5',
        architectures: ['Chronos2Model'],
        d_model: 768,
        d_ff: 3072,
        d_kv: 64,
        num_heads: 12,
        num_layers: 12,
        vocab_size: 2,
        chronos_config: { context_length: 8192, input_patch_size: 16, quantiles: [0.1, 0.5, 0.9] },
      },
      'autogluon/chronos-2'
    )
    expect(compileBlockGraphFromSpec(chronos2Spec).towers.map(t => t.role)).toEqual(['encoder'])

    const chronosBoltSpec = parseConfig(
      {
        model_type: 't5',
        architectures: ['ChronosBoltModelForForecasting'],
        is_encoder_decoder: true,
        d_model: 512,
        d_ff: 2048,
        d_kv: 64,
        num_heads: 8,
        num_layers: 6,
        num_decoder_layers: 6,
        vocab_size: 2,
        chronos_config: { context_length: 2048, input_patch_size: 16, prediction_length: 64, quantiles: [0.1, 0.5, 0.9] },
      },
      'autogluon/chronos-bolt-small'
    )
    const cbBg = compileBlockGraphFromSpec(chronosBoltSpec)
    expect(findBlockTower(cbBg, 'decoder')?.config?.head.kind).toBe('forecast_head')
  })

  it('enforces retirement of architectureIR.ts and strict pure import boundaries on graph/ & choreography/', () => {
    const allSrcRaw = import.meta.glob('../../**/*.{ts,tsx}', {
      query: '?raw',
      import: 'default',
      eager: true,
    })

    const paths = Object.keys(allSrcRaw)
    expect(paths.some(p => p.includes('engine/ir/architectureIR'))).toBe(false)

    for (const [filePath, raw] of Object.entries(allSrcRaw)) {
      if (filePath.includes('blockgraph-and-atlas.test.ts')) continue
      const content = typeof raw === 'string' ? raw : ''
      const importLines = content
        .split('\n')
        .filter(line => /^\s*(import|export)\b/.test(line))
        .join('\n')
      expect(importLines, `${filePath} must not import retired architectureIR`).not.toMatch(/architectureIR/)
    }

    const pureRaw = import.meta.glob('../{graph,choreography}/*.ts', {
      query: '?raw',
      import: 'default',
      eager: true,
    })
    const pureModules = Object.entries(pureRaw)
    expect(pureModules.length).toBeGreaterThanOrEqual(6)

    for (const [filePath, raw] of pureModules) {
      const content = typeof raw === 'string' ? raw : ''
      const importLines = content
        .split('\n')
        .filter(line => /^\s*(import|export)\b/.test(line))
        .join('\n')
      expect(importLines, `${filePath} must not import React`).not.toMatch(/['"]react(['"/])?/)
      expect(importLines, `${filePath} must not import Three.js`).not.toMatch(/['"]three(['"/])?/)
      expect(importLines, `${filePath} must not import visualization/`).not.toMatch(/visualization\//)
      expect(importLines, `${filePath} must not import api.ts`).not.toMatch(/shared\/api\/api/)
      expect(content, `${filePath} must not contain 'as any'`).not.toMatch(/\bas\s+any\b/)
      expect(content, `${filePath} must not contain ': any'`).not.toMatch(/:\s*any\b/)
    }
  })
})
