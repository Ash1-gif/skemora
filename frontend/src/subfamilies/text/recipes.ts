/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'text' (39 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/text.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const TEXT_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "text.causal_dense_llm",
    "familyId": "text",
    "displayName": "Causal Dense LLM Decoder",
    "tensorMatch": {
      "requiredPatterns": [
        "self_attn\\.q_proj\\.weight",
        "self_attn\\.k_proj\\.weight",
        "mlp\\.gate_proj\\.weight"
      ],
      "optionalPatterns": [
        "self_attn\\.q_proj\\.bias",
        "rotary_emb\\.inv_freq"
      ],
      "forbiddenPatterns": [
        "experts\\.\\d+\\.",
        "kv_a_proj_with_mqa",
        "linear_attn\\.",
        "visual\\.patch_embed",
        "visual\\.merger",
        "vision_tower",
        "vision_model",
        "multi_modal_projector"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P1",
      "llama",
      "qwen2",
      "qwen2_5",
      "qwen3"
    ]
  },
  {
    "id": "text.causal_parallel_block",
    "familyId": "text",
    "displayName": "Causal Parallel-Block LLM",
    "tensorMatch": {
      "requiredPatterns": [
        "causal_parallel_block"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P1",
      "falcon",
      "gpt_neox",
      "gptj",
      "codegen"
    ]
  },
  {
    "id": "text.causal_moe",
    "familyId": "text",
    "displayName": "Sparse Mixture-of-Experts LLM",
    "tensorMatch": {
      "requiredPatterns": [
        "self_attn\\.q_proj\\.weight",
        "(?:mlp\\.gate\\.weight|experts\\.\\d+\\.)"
      ],
      "optionalPatterns": [
        "q_norm\\.weight",
        "k_norm\\.weight",
        "shared_expert"
      ],
      "forbiddenPatterns": [
        "kv_a_proj_with_mqa",
        "linear_attn\\."
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "qk_norm": "norm.qk_norm",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.moe_sparse"
      }
    },
    "tags": [
      "P1",
      "qwen3_moe",
      "mixtral",
      "glm4_moe",
      "gpt_oss"
    ]
  },
  {
    "id": "text.causal_mla",
    "familyId": "text",
    "displayName": "Multi-Head Latent Attention (MLA) MoE LLM",
    "tensorMatch": {
      "requiredPatterns": [
        "kv_a_proj_with_mqa",
        "o_proj\\.weight",
        "(?:mlp\\.gate\\.weight|experts\\.\\d+\\.)"
      ],
      "optionalPatterns": [
        "shared_experts",
        "eh_proj",
        "weight_scale_inv",
        "q_a_proj"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "0": {
        "norm": "norm.rmsnorm",
        "attention": "attn.mla",
        "position": "pos.decoupled_rope",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      },
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.mla",
        "position": "pos.decoupled_rope",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.moe_shared_routed"
      }
    },
    "tags": [
      "P1",
      "deepseek_v2",
      "deepseek_v3",
      "minicpm3",
      "sarvam_mla"
    ]
  },
  {
    "id": "text.encoder_only_postln",
    "familyId": "text",
    "displayName": "Bidirectional Encoder (Post-LN / Classic)",
    "tensorMatch": {
      "requiredPatterns": [
        "encoder_only_postln"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.learned_embed",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P1",
      "bert",
      "roberta",
      "xlm-roberta",
      "xlm_roberta"
    ]
  },
  {
    "id": "text.encoder_only_rope",
    "familyId": "text",
    "displayName": "Bidirectional RoPE Encoder",
    "tensorMatch": {
      "requiredPatterns": [
        "encoder_only_rope"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P1",
      "modernbert",
      "nomic_bert",
      "gte",
      "eurobert"
    ]
  },
  {
    "id": "text.encoder_decoder",
    "familyId": "text",
    "displayName": "Sequence-to-Sequence Encoder-Decoder",
    "tensorMatch": {
      "requiredPatterns": [
        "encoder_decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.cross_attention",
        "position": "pos.relative_bias",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P1",
      "t5",
      "mt5",
      "umt5",
      "bart"
    ]
  },
  {
    "id": "text.sparse_indexer_llm",
    "familyId": "text",
    "displayName": "Sparse Indexer & Hyper-Connection LLM",
    "tensorMatch": {
      "requiredPatterns": [
        "sparse_indexer_llm"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.sparse_nsa",
        "position": "pos.decoupled_rope",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.moe_shared_routed"
      }
    },
    "tags": [
      "P1",
      "deepseek_v32",
      "deepseek_v4"
    ]
  },
  {
    "id": "text.hybrid_linear_attention",
    "familyId": "text",
    "displayName": "Hybrid Linear Attention + Causal GQA",
    "tensorMatch": {
      "requiredPatterns": [
        "linear_attn\\.",
        "(?:mlp\\.gate\\.weight|experts\\.\\d+\\.)"
      ],
      "optionalPatterns": [
        "q_norm\\.weight",
        "shared_expert",
        "visual\\."
      ],
      "forbiddenPatterns": [
        "kv_a_proj_with_mqa"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "deltanet": {
        "norm": "norm.rmsnorm",
        "attention": "attn.linear_deltanet",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.moe_shared_routed"
      },
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "qk_norm": "norm.qk_norm",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.moe_shared_routed"
      }
    },
    "tags": [
      "P1",
      "qwen3_5",
      "qwen3_5_text",
      "qwen4_moe",
      "qwen4_moe_text"
    ]
  },
  {
    "id": "text.pure_ssm_mamba",
    "familyId": "text",
    "displayName": "Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)",
    "tensorMatch": {
      "requiredPatterns": [
        "mixer\\\\\\.A_log",
        "mixer\\\\\\.dt_proj"
      ],
      "optionalPatterns": [
        "mixer\\\\\\.in_proj",
        "mixer\\\\\\.conv1d",
        "embeddings",
        "embed_tokens"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "mixer.mamba2",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P3",
      "mamba",
      "mamba2",
      "falcon_mamba",
      "striped_hyena",
      "MambaForCausalLM",
      "Mamba2ForCausalLM"
    ]
  },
  {
    "id": "text.hybrid_ssm_transformer",
    "familyId": "text",
    "displayName": "Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)",
    "tensorMatch": {
      "requiredPatterns": [
        "mamba",
        "self_attn"
      ],
      "optionalPatterns": [
        "feed_forward\\\\\\.router",
        "embed_tokens",
        "ssm",
        "A_log"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "mixer.mamba2",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P3",
      "jamba",
      "zamba",
      "zamba2",
      "bamba",
      "JambaForCausalLM",
      "Zamba2ForCausalLM"
    ]
  },
  {
    "id": "text.linear_rnn_xlstm",
    "familyId": "text",
    "displayName": "Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma)",
    "tensorMatch": {
      "requiredPatterns": [
        "time_decay",
        "time_mix"
      ],
      "optionalPatterns": [
        "rg_lru",
        "mlstm",
        "embeddings",
        "channel_mix"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P3",
      "rwkv",
      "rwkv7",
      "xlstm",
      "recurrent_gemma",
      "RwkvForCausalLM",
      "Rwkv7ForCausalLM"
    ]
  },
  {
    "id": "text.causal_conv_hybrid",
    "familyId": "text",
    "displayName": "Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3)",
    "tensorMatch": {
      "requiredPatterns": [
        "conv\\\\\\.in_proj",
        "short_conv"
      ],
      "optionalPatterns": [
        "self_attn",
        "embed_tokens",
        "feed_forward",
        "lm_head"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "mixer.short_conv",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P3",
      "lfm2",
      "lfm2_moe",
      "lfm3",
      "Lfm2ForCausalLM",
      "Lfm2MoeForCausalLM"
    ]
  },
  {
    "id": "text.efficient_attention_encoder",
    "familyId": "text",
    "displayName": "Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)",
    "tensorMatch": {
      "requiredPatterns": [
        "query_global",
        "key_global"
      ],
      "optionalPatterns": [
        "value_global",
        "landmarks",
        "embeddings",
        "attention\\\\\\.self"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P3",
      "longformer",
      "big_bird",
      "nystromformer",
      "yoso",
      "LongformerModel",
      "LongformerForMaskedLM"
    ]
  },
  {
    "id": "text.encoder_conv_mixers",
    "familyId": "text",
    "displayName": "Specialized Conv/Bottleneck/Char BERT Encoders (ConvBERT / MobileBERT / CANINE)",
    "tensorMatch": {
      "requiredPatterns": [
        "conv_kernel",
        "bottleneck"
      ],
      "optionalPatterns": [
        "char_embeddings",
        "entity_embeddings",
        "embeddings",
        "conv_attn"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "mixer.short_conv",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P3",
      "convbert",
      "squeezebert",
      "mobilebert",
      "canine",
      "ConvBertModel",
      "SqueezeBertModel"
    ]
  },
  {
    "id": "text.encoder_decoder_moe",
    "familyId": "text",
    "displayName": "Sparse MoE Encoder-Decoder (Switch Transformers / NLLB-MoE)",
    "tensorMatch": {
      "requiredPatterns": [
        "router\\\\\\.classifier",
        "experts\\\\\\.expert_"
      ],
      "optionalPatterns": [
        "EncDecAttention",
        "shared",
        "encoder\\\\\\.embed_tokens",
        "encoder\\\\\\.block\\.\\*mlp\\\\\\.router"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.cross_attention",
        "position": "pos.relative_bias",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P3",
      "switch_transformers",
      "nllb-moe",
      "SwitchTransformersForConditionalGeneration",
      "NllbMoeForConditionalGeneration"
    ]
  },
  {
    "id": "text.encoder_decoder_llm_adapted",
    "familyId": "text",
    "displayName": "LLM-Adapted Encoder-Decoder (T5Gemma / T5Gemma-2)",
    "tensorMatch": {
      "requiredPatterns": [
        "encoder\\\\\\.layers",
        "decoder\\\\\\.layers"
      ],
      "optionalPatterns": [
        "encoder_attn",
        "geglu",
        "embed_tokens",
        "cross_attn"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "attn.cross_attention",
        "position": "pos.relative_bias",
        "post_attn_norm": "norm.layernorm",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P3",
      "t5gemma",
      "t5gemma2",
      "T5GemmaForConditionalGeneration",
      "T5Gemma2ForConditionalGeneration"
    ]
  },
  {
    "id": "text.discrete_diffusion_lm",
    "familyId": "text",
    "displayName": "Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM)",
    "tensorMatch": {
      "requiredPatterns": [
        "mask_token",
        "timestep_emb"
      ],
      "optionalPatterns": [
        "model\\\\\\.layers",
        "embed_tokens",
        "time_embed",
        "layers\\\\\\."
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "diffusion_gemma",
      "llada",
      "dream",
      "mdlm",
      "DiffusionGemmaForCausalLM",
      "LLaDAModelLM"
    ]
  },
  {
    "id": "text.causal_ternary_bitnet",
    "familyId": "text",
    "displayName": "1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58)",
    "tensorMatch": {
      "requiredPatterns": [
        "bitlinear",
        "subln"
      ],
      "optionalPatterns": [
        "weight_scale",
        "ffn_sub_norm",
        "embed_tokens",
        "attn_sub_norm"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "bitnet",
      "BitNetForCausalLM",
      "BitNetModel"
    ]
  },
  {
    "id": "text.causal_differential_attention",
    "familyId": "text",
    "displayName": "Differential Noise-Canceling Transformer (DiffLlama / DiffTransformer)",
    "tensorMatch": {
      "requiredPatterns": [
        "lambda_q1",
        "lambda_k1"
      ],
      "optionalPatterns": [
        "lambda_q2",
        "subln",
        "embed_tokens",
        "self_attn"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "diffllama",
      "DiffLlamaForCausalLM",
      "DiffLlamaModel"
    ]
  },
  {
    "id": "text.causal_mixture_of_attention",
    "familyId": "text",
    "displayName": "Dual Mixture-of-Attention + Mixture-of-Experts (JetMoE)",
    "tensorMatch": {
      "requiredPatterns": [
        "MoA",
        "experts\\\\\\.weight"
      ],
      "optionalPatterns": [
        "kv_proj",
        "router",
        "embed_tokens",
        "self_attn\\\\\\.router"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "jetmoe",
      "JetMoeForCausalLM",
      "JetMoeModel"
    ]
  },
  {
    "id": "text.looped_recurrent_depth",
    "familyId": "text",
    "displayName": "Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)",
    "tensorMatch": {
      "requiredPatterns": [
        "input_layers",
        "recurrent_block"
      ],
      "optionalPatterns": [
        "output_layers",
        "adapter",
        "embed_tokens",
        "prelude"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "dory",
      "inkling2_loop",
      "huginn",
      "ouro",
      "DoryForCausalLM",
      "Inkling2LoopForCausalLM"
    ]
  },
  {
    "id": "text.hierarchical_reasoning",
    "familyId": "text",
    "displayName": "Nested Slow/Fast Cycle Hierarchical Reasoning Net (HRM-Text)",
    "tensorMatch": {
      "requiredPatterns": [
        "H_level",
        "L_level"
      ],
      "optionalPatterns": [
        "h_init",
        "l_init",
        "embed_tokens",
        "inner"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "hrm_text",
      "HrmTextForCausalLM",
      "HRMTextModel"
    ]
  },
  {
    "id": "text.encoder_moe_classifier",
    "familyId": "text",
    "displayName": "Sliding-Window MoE Token Classifier (OpenAI Privacy Filter)",
    "tensorMatch": {
      "requiredPatterns": [
        "sliding_window",
        "moe"
      ],
      "optionalPatterns": [
        "classifier",
        "embed_tokens",
        "self_attn",
        "router"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.moe_sparse"
      }
    },
    "tags": [
      "P6",
      "openai_privacy_filter",
      "OpenaiPrivacyFilterForTokenClassification",
      "OpenaiPrivacyFilterModel"
    ]
  },
  {
    "id": "text.mlp_and_fourier_token_mixer",
    "familyId": "text",
    "displayName": "Attention-Free FFT & Spatial Gating Mixer (FNet / gMLP)",
    "tensorMatch": {
      "requiredPatterns": [
        "fourier",
        "fft"
      ],
      "optionalPatterns": [
        "spatial_gating",
        "embeddings",
        "sgu",
        "intermediate"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "fnet",
      "gmlp",
      "FNetForMaskedLM",
      "FNetModel"
    ]
  },
  {
    "id": "text.permutation_lm",
    "familyId": "text",
    "displayName": "Two-Stream Segment-Recurrent Permutation LM (XLNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "mask_emb",
        "rel_attn"
      ],
      "optionalPatterns": [
        "seg_embed",
        "r_w_bias",
        "word_embedding",
        "mems"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "xlnet",
      "XLNetLMHeadModel",
      "XLNetModel"
    ]
  },
  {
    "id": "text.retrieval_augmented_architecture",
    "familyId": "text",
    "displayName": "Dual-Encoder MIPS Retrieval + Cross-Attn Generator (RAG / DPR / RETRO)",
    "tensorMatch": {
      "requiredPatterns": [
        "question_encoder",
        "ctx_encoder"
      ],
      "optionalPatterns": [
        "generator",
        "chunked_cross_attn",
        "retriever",
        "lm_head"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "dpr",
      "rag",
      "retro",
      "realm",
      "RagSequenceForGeneration",
      "RagTokenForGeneration"
    ]
  },
  {
    "id": "text.table_encoder",
    "familyId": "text",
    "displayName": "2D Table Row/Column-Rank BERT Encoder (TaPas)",
    "tensorMatch": {
      "requiredPatterns": [
        "row_embeddings",
        "column_embeddings"
      ],
      "optionalPatterns": [
        "rank_embeddings",
        "aggregation_classifier",
        "encoder\\\\\\.layer",
        "output_weights"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "tapas",
      "TapasModel",
      "TapasForQuestionAnswering"
    ]
  },
  {
    "id": "text.byte_latent_tokenizer_free",
    "familyId": "text",
    "displayName": "Tokenizer-Free Dynamic Byte-Patch Transformer (BLT / ByT5 / MEGABYTE)",
    "tensorMatch": {
      "requiredPatterns": [
        "local_encoder",
        "patch_transformer"
      ],
      "optionalPatterns": [
        "local_decoder",
        "byte_embed",
        "entropy",
        "global_transformer"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "blt",
      "byt5",
      "megabyte",
      "BLTForCausalLM",
      "MegabyteModel"
    ]
  },
  {
    "id": "text.prefix_lm",
    "familyId": "text",
    "displayName": "Non-Causal Bidirectional Prefix + Causal Generation LM (UL2 / ChatGLM-6B)",
    "tensorMatch": {
      "requiredPatterns": [
        "prefix_mask",
        "rotary_pos_emb"
      ],
      "optionalPatterns": [
        "glm_block",
        "word_embeddings",
        "embed_tokens",
        "encoder\\\\\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "ul2",
      "chatglm",
      "chatglm_6b",
      "ChatGLMForConditionalGeneration",
      "UL2Model"
    ]
  },
  {
    "id": "text.ttt_test_time_training",
    "familyId": "text",
    "displayName": "Test-Time Training Inner-Learner Sequence Layer (TTT-Linear / TTT-MLP)",
    "tensorMatch": {
      "requiredPatterns": [
        "ttt_norm",
        "W1"
      ],
      "optionalPatterns": [
        "b1",
        "learnable_ttt_lr",
        "embed_tokens",
        "W2"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "ttt",
      "ttt_linear",
      "ttt_mlp",
      "TTTForCausalLM",
      "TTTModel"
    ]
  },
  {
    "id": "text.vanilla_recurrent",
    "familyId": "text",
    "displayName": "Classical Elman Recurrent Neural Network (RNN)",
    "tensorMatch": {
      "requiredPatterns": [
        "rnn\\\\\\.weight_ih",
        "rnn\\\\\\.weight_hh"
      ],
      "optionalPatterns": [
        "embedding",
        "weight_ih",
        "weight_hh",
        "pooler"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "elman_rnn",
      "rnn_seq",
      "ElmanRNNModel",
      "RNNForSequenceClassification"
    ]
  },
  {
    "id": "text.lstm_recurrent",
    "familyId": "text",
    "displayName": "Long Short-Term Memory Gated Network (LSTM)",
    "tensorMatch": {
      "requiredPatterns": [
        "lstm\\\\\\.weight_ih",
        "lstm\\\\\\.weight_hh"
      ],
      "optionalPatterns": [
        "embedding",
        "weight_ih",
        "weight_hh",
        "pooler"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "lstm_seq",
      "slstm",
      "LSTMForSequenceClassification",
      "LSTMModel"
    ]
  },
  {
    "id": "text.gru_recurrent",
    "familyId": "text",
    "displayName": "Gated Recurrent Unit Stack (GRU)",
    "tensorMatch": {
      "requiredPatterns": [
        "gru\\\\\\.weight_ih",
        "gru\\\\\\.weight_hh"
      ],
      "optionalPatterns": [
        "embedding",
        "weight_ih",
        "weight_hh",
        "pooler"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "gru_seq",
      "GRUForSequenceClassification",
      "GRUModel"
    ]
  },
  {
    "id": "text.bidirectional_recurrent",
    "familyId": "text",
    "displayName": "Bidirectional Sequence Encoder (BiLSTM / BiGRU + CRF)",
    "tensorMatch": {
      "requiredPatterns": [
        "_reverse",
        "weight_ih_l0_reverse"
      ],
      "optionalPatterns": [
        "crf",
        "embedding",
        "lstm",
        "gru"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "bilstm",
      "bigru",
      "BiLSTMForTokenClassification",
      "BiGRUModel"
    ]
  },
  {
    "id": "text.convolutional_sequence",
    "familyId": "text",
    "displayName": "Dilated Causal Sequence ConvNet (ByteNet / WaveNet Seq / Gated ConvS2S)",
    "tensorMatch": {
      "requiredPatterns": [
        "dilated_conv",
        "glu"
      ],
      "optionalPatterns": [
        "masked_conv",
        "embed",
        "convolutions",
        "conv1d"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "mixer.short_conv",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "bytenet",
      "wavenet_text",
      "convseq",
      "ByteNetForCausalLM",
      "ConvSeq2SeqModel"
    ]
  },
  {
    "id": "text.memory_augmented",
    "familyId": "text",
    "displayName": "Differentiable External Memory Controller (NTM / DNC / Memory Net)",
    "tensorMatch": {
      "requiredPatterns": [
        "memory_matrix",
        "read_heads"
      ],
      "optionalPatterns": [
        "write_heads",
        "temporal_link",
        "embed",
        "controller"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "ntm",
      "dnc",
      "memory_network",
      "NeuralTuringMachineModel",
      "DNCModel"
    ]
  },
  {
    "id": "text.hybrid_conv_attention",
    "familyId": "text",
    "displayName": "Implicit Long-Conv + Attention Hybrid (Hyena-Transformer / H3 / Monarch Mixer)",
    "tensorMatch": {
      "requiredPatterns": [
        "hyena_filter",
        "implicit_filter"
      ],
      "optionalPatterns": [
        "monarch",
        "embed_tokens",
        "hyena",
        "filter"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "mixer.short_conv",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "hyena_hybrid",
      "h3",
      "monarch_mixer",
      "HyenaHybridForCausalLM",
      "H3ForCausalLM"
    ]
  },
  {
    "id": "text.continuous_time_sequence",
    "familyId": "text",
    "displayName": "Continuous-Time ODE/Liquid Time-Constant Sequence Net (ODE-RNN / LTC)",
    "tensorMatch": {
      "requiredPatterns": [
        "ode_func",
        "ltc_cell"
      ],
      "optionalPatterns": [
        "tau_sys",
        "embed",
        "ltc",
        "cfc"
      ],
      "layerPrefixPatterns": [
        "^(?:language_model\\.model\\.layers|model\\.language_model\\.layers|model\\.layers|transformer\\.h|gpt_neox\\.layers|encoder\\.layer|decoder\\.block)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "position": "pos.rope_implicit",
        "post_attn_norm": "norm.rmsnorm",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "ode_rnn",
      "ltc_seq",
      "ncp_seq",
      "ODERNNModel",
      "LTCSequenceModel"
    ]
  }
]
