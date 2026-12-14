/**
 * Layer 2 Declarative Sub-Family Recipes (`src/core/resolver/recipes.ts`).
 * Pure serializable SafeTensors tensor-signature matchers + variant slot bindings.
 * Zero config.json rules, zero React/SVG/JSX code.
 */
import type { SubFamilyRecipe } from '../ir'

export const BUILTIN_SUBFAMILY_RECIPES: SubFamilyRecipe[] = [
  {
    id: 'deepseek_v3_mla_moe',
    familyId: 'text',
    displayName: 'DeepSeek-V3 / R1 (MLA + Fine-Grained Shared MoE)',
    tensorMatch: {
      requiredPatterns: [
        'kv_a_proj_with_mqa',
        'o_proj\\.weight',
        '(?:mlp\\.gate\\.weight|experts\\.\\d+\\.)',
      ],
      optionalPatterns: ['shared_experts', 'eh_proj', 'weight_scale_inv', 'q_a_proj'],
      layerPrefixPatterns: ['^model\\.layers\\.(\\d+)\\.'],
    },
    variantSlots: {
      '0': {
        norm: 'norm.rmsnorm',
        attention: 'attn.mla',
        position: 'pos.decoupled_rope',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.swiglu',
      },
      '1': {
        norm: 'norm.rmsnorm',
        attention: 'attn.mla',
        position: 'pos.decoupled_rope',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.moe_shared_routed',
      },
      main: {
        norm: 'norm.rmsnorm',
        attention: 'attn.mla',
        position: 'pos.decoupled_rope',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.moe_shared_routed',
      },
    },
    tags: ['llm', 'mla', 'moe', 'fp8'],
  },
  {
    id: 'qwen3_next_hybrid_deltanet',
    familyId: 'text',
    displayName: 'Qwen3-Next / Qwen3.5 Hybrid DeltaNet + MoE',
    tensorMatch: {
      requiredPatterns: [
        'linear_attn\\.',
        '(?:mlp\\.gate\\.weight|experts\\.\\d+\\.)',
      ],
      optionalPatterns: ['q_norm\\.weight', 'shared_expert', 'visual\\.'],
      forbiddenPatterns: ['kv_a_proj_with_mqa'],
      layerPrefixPatterns: ['^(?:model\\.(?:language_model\\.)?layers)\\.(\\d+)\\.'],
    },
    variantSlots: {
      deltanet: {
        norm: 'norm.rmsnorm',
        attention: 'attn.linear_deltanet',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.moe_shared_routed',
      },
      main: {
        norm: 'norm.rmsnorm',
        attention: 'attn.gqa',
        qk_norm: 'norm.qk_norm',
        position: 'pos.rope_implicit',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.moe_shared_routed',
      },
    },
    tags: ['llm', 'hybrid', 'deltanet', 'moe'],
  },
  {
    id: 'qwen3_moe_qk_norm',
    familyId: 'text',
    displayName: 'Qwen3 Sparse MoE with QK-Norm',
    tensorMatch: {
      requiredPatterns: [
        'self_attn\\.q_norm\\.weight',
        'self_attn\\.k_norm\\.weight',
        '(?:mlp\\.gate\\.weight|experts\\.\\d+\\.)',
      ],
      optionalPatterns: ['rotary_emb', 'post_attention_layernorm'],
      forbiddenPatterns: ['kv_a_proj_with_mqa', 'linear_attn\\.'],
      layerPrefixPatterns: ['^model\\.layers\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.rmsnorm',
        attention: 'attn.gqa',
        qk_norm: 'norm.qk_norm',
        position: 'pos.rope_implicit',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.moe_sparse',
      },
    },
    tags: ['llm', 'moe', 'qk-norm'],
  },
  {
    id: 'qwen3_dense_qk_norm',
    familyId: 'text',
    displayName: 'Qwen3 Dense GQA with QK-Norm',
    tensorMatch: {
      requiredPatterns: [
        'self_attn\\.q_norm\\.weight',
        'self_attn\\.k_norm\\.weight',
        'mlp\\.gate_proj\\.weight',
      ],
      forbiddenPatterns: ['experts\\.\\d+\\.', 'linear_attn\\.'],
      layerPrefixPatterns: ['^model\\.layers\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.rmsnorm',
        attention: 'attn.gqa',
        qk_norm: 'norm.qk_norm',
        position: 'pos.rope_implicit',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.swiglu',
      },
    },
    tags: ['llm', 'dense', 'qk-norm'],
  },
  {
    id: 'qwen2_gqa',
    familyId: 'text',
    displayName: 'Qwen2 / Qwen2.5 Dense GQA with QKV Bias',
    tensorMatch: {
      requiredPatterns: [
        'self_attn\\.q_proj\\.weight',
        'self_attn\\.q_proj\\.bias',
        'self_attn\\.k_proj\\.bias',
        'mlp\\.gate_proj\\.weight',
      ],
      optionalPatterns: ['rotary_emb\\.inv_freq'],
      forbiddenPatterns: ['self_attn\\.q_norm', 'experts\\.\\d+\\.', 'kv_a_proj_with_mqa'],
      layerPrefixPatterns: ['^model\\.layers\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.rmsnorm',
        attention: 'attn.gqa',
        position: 'pos.rope_implicit',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.swiglu',
      },
    },
    tags: ['llm', 'gqa', 'qkv-bias'],
  },
  {
    id: 'llama_smollm_gqa',
    familyId: 'text',
    displayName: 'Llama-3 / SmolLM2 Bias-Free GQA SwiGLU',
    tensorMatch: {
      requiredPatterns: [
        'self_attn\\.q_proj\\.weight',
        'self_attn\\.k_proj\\.weight',
        'mlp\\.gate_proj\\.weight',
        'input_layernorm\\.weight',
      ],
      optionalPatterns: ['rotary_emb\\.inv_freq'],
      forbiddenPatterns: ['q_proj\\.bias', 'q_norm', 'experts\\.\\d+\\.', 'kv_a_proj_with_mqa'],
      layerPrefixPatterns: ['^model\\.layers\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.rmsnorm',
        attention: 'attn.gqa',
        position: 'pos.rope_implicit',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.swiglu',
      },
    },
    tags: ['llm', 'gqa', 'swiglu'],
  },
  {
    id: 'sparse_moe_mixtral',
    familyId: 'text',
    displayName: 'Sparse Top-K MoE Transformer',
    tensorMatch: {
      requiredPatterns: ['(?:block_sparse_moe|mlp\\.experts\\.\\d+\\.)', 'q_proj\\.weight'],
      forbiddenPatterns: ['kv_a_proj_with_mqa', 'shared_expert', 'q_norm'],
      layerPrefixPatterns: ['^model\\.layers\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.rmsnorm',
        attention: 'attn.gqa',
        position: 'pos.rope_implicit',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.moe_sparse',
      },
    },
    tags: ['llm', 'moe'],
  },
  {
    id: 'mamba_ssm',
    familyId: 'text',
    displayName: 'Mamba State-Space Sequence Model',
    tensorMatch: {
      requiredPatterns: ['A_log', 'in_proj\\.weight', 'out_proj\\.weight'],
      forbiddenPatterns: ['q_proj\\.weight'],
      layerPrefixPatterns: ['^(?:backbone\\.layers|model\\.layers)\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.rmsnorm',
        attention: 'mixer.mamba2',
      },
    },
    tags: ['ssm', 'linear-time'],
  },
  {
    id: 'vlm_dual_tower',
    familyId: 'multimodal',
    displayName: 'Dual-Tower Vision-Language Model',
    tensorMatch: {
      requiredPatterns: [
        '(?:vision_tower|vision_model|visual\\.)',
        '(?:multi_modal_projector|mm_projector|merger)',
      ],
      optionalPatterns: ['language_model', 'embed_tokens'],
      layerPrefixPatterns: ['^(?:language_model\\.)?model\\.layers\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.rmsnorm',
        attention: 'attn.gqa',
        position: 'pos.rope_implicit',
        post_attn_norm: 'norm.rmsnorm',
        ffn: 'ffn.swiglu',
      },
    },
    tags: ['vlm', 'multimodal'],
  },
  {
    id: 'vision_vit',
    familyId: 'vision',
    displayName: 'Vision Transformer (ViT / SigLIP / DINO)',
    tensorMatch: {
      requiredPatterns: ['(?:patch_embed|patch_embedding)', '(?:q_proj|qkv)\\.weight'],
      forbiddenPatterns: ['embed_tokens', 'lm_head', 'multi_modal_projector'],
      layerPrefixPatterns: ['^(?:vision_model\\.encoder\\.layers|blocks|encoder\\.layer)\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.layernorm',
        attention: 'attn.mha',
        position: 'pos.learned_embed',
        post_attn_norm: 'norm.layernorm',
        ffn: 'ffn.dense_mlp',
      },
    },
    tags: ['vision', 'vit'],
  },
  {
    id: 'diffusion_mmdit',
    familyId: 'vision',
    displayName: 'Diffusion DiT / MM-DiT Backbone',
    tensorMatch: {
      requiredPatterns: ['(?:transformer_blocks|joint_blocks).*attn', '(?:time_embed|t_embedder|context_embedder)'],
      layerPrefixPatterns: ['^(?:transformer_blocks|joint_blocks)\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.adaln',
        attention: 'attn.mha',
        ffn: 'ffn.geglu',
      },
    },
    tags: ['diffusion', 'dit'],
  },
  {
    id: 'diffusion_unet',
    familyId: 'vision',
    displayName: 'Latent Diffusion UNet Backbone',
    tensorMatch: {
      requiredPatterns: ['(?:down_blocks|up_blocks)', 'mid_block'],
      layerPrefixPatterns: ['^(?:down_blocks|up_blocks)\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.layernorm',
        attention: 'attn.cross_attention',
        ffn: 'ffn.geglu',
      },
    },
    tags: ['diffusion', 'unet'],
  },
  {
    id: 'audio_asr',
    familyId: 'audio',
    displayName: 'Encoder-Decoder Speech / ASR Model',
    tensorMatch: {
      requiredPatterns: ['(?:conv1\\.weight|feature_extractor|audio_tower)', '(?:q_proj|k_proj)'],
      forbiddenPatterns: ['embed_tokens\\.weight', 'patch_embedding'],
      layerPrefixPatterns: ['^(?:model\\.encoder\\.layers|encoder\\.layers)\\.(\\d+)\\.'],
    },
    variantSlots: {
      main: {
        norm: 'norm.layernorm',
        attention: 'attn.mha',
        post_attn_norm: 'norm.layernorm',
        ffn: 'ffn.dense_mlp',
      },
    },
    tags: ['audio', 'asr'],
  },
]
