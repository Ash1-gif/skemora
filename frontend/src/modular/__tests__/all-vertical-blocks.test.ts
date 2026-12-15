import { beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { clearApiCache } from '../../shared/api/api'
import {
  collectBlockComposableBlueprints,
  compileModelScene,
  createEvidenceFromFixtures,
  getBlockPlugin,
  listBlockPlugins,
  preloadAllShowcases,
  preloadAllSubfamilies,
  preloadAtlasBuilder,
  runBlockNarration,
  type ModelEvidence,
} from '../index'
import { getBlock3D, listBlocks3D } from '../blocks/atlas3dRegistry'
import { buildVisionPatches } from '../../engine/semantic/flowSimulation'

const EXPECTED_BLOCK_IDS = [
  'block.attention',
  'block.mla',
  'block.ssm',
  'block.mlp',
  'block.moe',
  'block.norm',
  'block.io',
  'block.vision_tower',
  'block.projector',
  'block.vae',
  'block.dit',
  'block.unet',
  'block.audio',
  'block.specialized',
]

const EXPECTED_BLOCK_3D_IDS = [
  'block.attention',
  'block.mla',
  'block.ssm',
  'block.mlp',
  'block.moe',
  'block.norm',
  'block.io',
  'block.vision_tower',
  'block.projector',
  'block.vae',
  'block.dit',
  'block.unet',
  'block.audio',
  'block.specialized',
]

const EXPECTED_BLUEPRINT_KEYS = [
  'timestep_schedule',
  'dit_block',
  'unet_down',
  'unet_bottleneck',
  'unet_up',
  'conv_pyramid',
  'audio_frontend',
  'rvq_codebook',
  'vocoder_synth',
  'graph_mp',
  'tabular_tree',
  'tabular_attn',
  'world_dynamics',
  'action_policy',
  'spatial_3d',
  'scientific_field',
  'vae_encoder',
  'vae_decoder',
]

const DEFAULT_TOKENS = [
  { text: 'Explain', tokenId: 10 },
  { text: 'how', tokenId: 11 },
]

function verifyBenchmarkFlowSync(ev: ModelEvidence, selectedLayer = 0, isVision = false): void {
  const scene = compileModelScene(ev)
  const timeline = scene.buildFlowTimeline({
    prompt: 'Explain how',
    preset: 3,
    selectedLayer,
    selectedVisionLayer: 0,
  })
  expect(timeline.length).toBeGreaterThanOrEqual(4)

  const grid =
    isVision || scene.archSpec.vision ? buildVisionPatches(scene.archSpec) : null
  const atlas = scene.buildAtlas({
    tokens: DEFAULT_TOKENS,
    grid,
    preset: 3,
    selectedLayer,
    selectedVisionLayer: 0,
  })
  for (const stage of timeline) {
    expect(
      atlas.flows.has(stage.id),
      `${ev.repoId} missing 3D atlas flow for '${stage.id}'`,
    ).toBe(true)
  }
}

describe('Step 4: Complete Vertical BlockPlugin Migration & Monolith Drainage', () => {
  beforeAll(async () => {
    await preloadAtlasBuilder()
    await preloadAllSubfamilies()
    await preloadAllShowcases()
  })

  beforeEach(() => {
    clearApiCache()
  })

  it('registers all 14 vertical BlockPlugins and 14 lazy 3D Atlas BlockPlugins', () => {
    const pluginIds = listBlockPlugins().map(p => p.id)
    for (const id of EXPECTED_BLOCK_IDS) {
      expect(getBlockPlugin(id), `missing core BlockPlugin ${id}`).toBeDefined()
      expect(pluginIds).toContain(id)
    }

    const atlas3dIds = listBlocks3D().map(p => p.blockId)
    for (const id of EXPECTED_BLOCK_3D_IDS) {
      expect(getBlock3D(id), `missing 3D Atlas plugin ${id}`).toBeDefined()
      expect(atlas3dIds).toContain(id)
    }

    const blueprints = collectBlockComposableBlueprints()
    for (const key of EXPECTED_BLUEPRINT_KEYS) {
      expect(blueprints[key]?.length ?? 0, `missing blueprint ${key}`).toBeGreaterThanOrEqual(2)
    }
  })

  it('retires all drained legacy atlas/parts/*.ts files except context.ts', () => {
    const atlasParts = Object.keys(import.meta.glob('../../visualization/diagram/atlas/parts/*.ts'))
    expect(atlasParts.length).toBe(1)
    expect(atlasParts[0].endsWith('/context.ts')).toBe(true)
  })

  it('achieves 100% 3D atlas.flows sync across all 10 benchmark paradigms', () => {
    // 1. Dense Decoder LLM
    verifyBenchmarkFlowSync(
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
        weightMap: { 'model.layers.0.self_attn.q_proj.weight': 's1' },
      }),
    )

    // 2. MLA + Shared/Routed MoE (DeepSeek-V3)
    verifyBenchmarkFlowSync(
      createEvidenceFromFixtures({
        repoId: 'deepseek-ai/DeepSeek-V3',
        rawConfig: {
          model_type: 'deepseek_v3',
          architectures: ['DeepseekV3ForCausalLM'],
          hidden_size: 7168,
          num_hidden_layers: 6,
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
        weightMap: {
          'model.layers.3.self_attn.kv_a_proj_with_mqa.weight': 's2',
          'model.layers.3.mlp.experts.0.gate_proj.weight': 's2',
        },
      }),
      3,
    )

    // 3. Qwen3-MoE
    verifyBenchmarkFlowSync(
      createEvidenceFromFixtures({
        repoId: 'Qwen/Qwen3-30B-A3B',
        rawConfig: {
          model_type: 'qwen3_moe',
          architectures: ['Qwen3MoeForCausalLM'],
          hidden_size: 2048,
          num_hidden_layers: 48,
          num_attention_heads: 32,
          num_key_value_heads: 4,
          num_experts: 128,
          num_experts_per_tok: 8,
          moe_intermediate_size: 768,
          vocab_size: 151936,
        },
        weightMap: { 'model.layers.0.mlp.experts.0.gate_proj.weight': 's1' },
      }),
    )

    // 4. Hybrid Linear Attention / DeltaNet + MoE (Qwen3-Next)
    verifyBenchmarkFlowSync(
      createEvidenceFromFixtures({
        repoId: 'Qwen/Qwen3-Next-80B-A3B-Instruct',
        rawConfig: {
          model_type: 'qwen3_next',
          architectures: ['Qwen3NextForCausalLM'],
          hidden_size: 2048,
          num_hidden_layers: 8,
          num_attention_heads: 16,
          num_key_value_heads: 2,
          layer_types: [
            'linear_attention',
            'linear_attention',
            'linear_attention',
            'full_attention',
            'linear_attention',
            'linear_attention',
            'linear_attention',
            'full_attention',
          ],
          linear_num_key_heads: 16,
          linear_num_value_heads: 32,
          linear_key_head_dim: 128,
          linear_value_head_dim: 128,
          num_experts: 512,
          num_experts_per_tok: 10,
          vocab_size: 151936,
        },
        weightMap: { 'model.layers.0.linear_attn.in_proj_qkvz.weight': 's1' },
      }),
    )

    // 5. VLM Dual Tower (Qwen2.5-VL)
    verifyBenchmarkFlowSync(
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
            out_hidden_size: 3584,
          },
        },
        weightMap: {
          'visual.blocks.0.attn.qkv.weight': 's1',
          'model.layers.0.self_attn.q_proj.weight': 's1',
        },
      }),
      0,
      true,
    )

    // 6. Standalone Vision Backbone (SigLIP)
    verifyBenchmarkFlowSync(
      createEvidenceFromFixtures({
        repoId: 'google/siglip-so400m-patch14-384',
        rawConfig: {
          model_type: 'siglip',
          architectures: ['SiglipModel'],
          vision_config: {
            model_type: 'siglip_vision_model',
            hidden_size: 1152,
            intermediate_size: 4304,
            num_hidden_layers: 27,
            num_attention_heads: 16,
            patch_size: 14,
            image_size: 384,
          },
        },
        weightMap: { 'vision_model.encoder.layers.0.self_attn.q_proj.weight': 's1' },
      }),
      0,
      true,
    )

    // 7. Encoder-Decoder (T5)
    verifyBenchmarkFlowSync(
      createEvidenceFromFixtures({
        repoId: 'google-t5/t5-base',
        rawConfig: {
          model_type: 't5',
          architectures: ['T5ForConditionalGeneration'],
          d_model: 768,
          d_ff: 3072,
          num_layers: 12,
          num_heads: 12,
          vocab_size: 32128,
          is_encoder_decoder: true,
        },
        weightMap: { 'encoder.block.0.layer.0.SelfAttention.q.weight': 's1' },
      }),
    )

    // 8. DiT Flow-Matching (FLUX.1-dev)
    verifyBenchmarkFlowSync(
      createEvidenceFromFixtures({
        repoId: 'black-forest-labs/FLUX.1-dev',
        modelIndex: {
          _class_name: 'FluxPipeline',
          transformer: ['diffusers', 'FluxTransformer2DModel'],
          vae: ['diffusers', 'AutoencoderKL'],
        },
        subConfigs: {
          transformer: { num_layers: 19, num_single_layers: 38, attention_head_dim: 128, num_attention_heads: 24 },
          vae: { latent_channels: 16, block_out_channels: [128, 256, 512, 512] },
        },
        weightMap: {
          'transformer.double_blocks.0.img_attn.qkv.weight': 's1',
          'vae.decoder.conv_out.weight': 's2',
        },
      }),
    )

    // 9. Spatial UNet Diffusion (SDXL Base)
    verifyBenchmarkFlowSync(
      createEvidenceFromFixtures({
        repoId: 'stabilityai/stable-diffusion-xl-base-1.0',
        modelIndex: {
          _class_name: 'StableDiffusionXLPipeline',
          unet: ['diffusers', 'UNet2DConditionModel'],
          vae: ['diffusers', 'AutoencoderKL'],
        },
        subConfigs: {
          unet: { sample_size: 128, block_out_channels: [320, 640, 1280] },
          vae: { latent_channels: 4, block_out_channels: [128, 256, 512, 512] },
        },
        weightMap: {
          'unet.down_blocks.0.resnets.0.conv1.weight': 's1',
          'vae.decoder.conv_out.weight': 's2',
        },
      }),
    )

    // 10. Audio / RVQ + Vocoder (ChatTTS)
    verifyBenchmarkFlowSync(
      createEvidenceFromFixtures({
        repoId: '2Noise/ChatTTS',
        rawConfig: {
          model_type: 'chattts',
          hidden_size: 768,
          num_hidden_layers: 20,
          num_attention_heads: 12,
        },
        weightMap: { 'gpt.layers.0.self_attn.q_proj.weight': 's1' },
      }),
    )
  })

  it('narrates domain stages cleanly through vertical blocks', () => {
    const fluxScene = compileModelScene(
      createEvidenceFromFixtures({
        repoId: 'black-forest-labs/FLUX.1-dev',
        modelIndex: { _class_name: 'FluxPipeline', transformer: ['diffusers', 'FluxTransformer2DModel'], vae: ['diffusers', 'AutoencoderKL'] },
        subConfigs: { transformer: { num_layers: 19 }, vae: { latent_channels: 16, block_out_channels: [128, 256, 512, 512] } },
        weightMap: { 'transformer.double_blocks.0.img_attn.qkv.weight': 's1' },
      }),
    )
    const ditNar = runBlockNarration(
      { id: 'dit_adaln', title: 'AdaLN Modulation', subtitle: 'Modulate step', role: 'aggregate' },
      { spec: fluxScene.archSpec, tokens: ['a'], grid: null, layer: 0, visionLayer: 0 },
    )
    expect(ditNar).not.toBeNull()
    expect(ditNar!.chapter).toContain('DiT')
  })
})
