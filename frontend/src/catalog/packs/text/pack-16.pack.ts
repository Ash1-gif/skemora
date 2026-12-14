import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "mistralai/Ministral-8B-Instruct-2410"
    ],
    "displayName": "Ministral 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Ministral 8B (mistralai/Ministral-8B-Instruct-2410) implements Causal Dense LLM Decoder via MistralForCausalLM (36 layers, D=4096; 188,975 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "mistralai_ministral_8b_instruct_2410_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 131072,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-7B-Instruct-v0.2"
    ],
    "displayName": "Mistral-7B-Instruct-v0.2",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Mistral-7B-Instruct-v0.2 (mistralai/Mistral-7B-Instruct-v0.2) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 854,788 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "mistralai_mistral_7b_instruct_v0_2_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 32000,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-7B-Instruct-v0.3"
    ],
    "displayName": "Mistral 7B Instruct v0.3",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Mistral 7B Instruct v0.3 (mistralai/Mistral-7B-Instruct-v0.3) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 1,516,912 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "mistralai_mistral_7b_instruct_v0_3_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 32768,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-7B-v0.1"
    ],
    "displayName": "Mistral-7B-v0.1",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Mistral-7B-v0.1 (mistralai/Mistral-7B-v0.1) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 201,605 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "mistralai_mistral_7b_v0_1_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 32000,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-Large-3-675B-Instruct-2512"
    ],
    "displayName": "Mistral Large 3",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Mistral Large 3 (mistralai/Mistral-Large-3-675B-Instruct-2512) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 3,521 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "mistralai_mistral_large_3_675b_instruct_2512_arch"
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-Large-4-1T-A52B"
    ],
    "displayName": "Mistral Large 4",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Mistral Large 4 (mistralai/Mistral-Large-4-1T-A52B) implements Sparse Mixture-of-Experts LLM via MistralLarge4ForConditionalGeneration (72 layers, D=6144; 331,422 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "mistralai_mistral_large_4_1t_a52b_arch",
      "hidden": 6144,
      "layers": 72,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 24576,
      "vocab": 204800,
      "contextLength": 1048576,
      "experts": 128,
      "activeExperts": 4,
      "resolution": "1540x1540"
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-Large-Instruct-2407"
    ],
    "displayName": "Mistral Large 2 (123B)",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Mistral Large 2 (123B) (mistralai/Mistral-Large-Instruct-2407) implements Causal Dense LLM Decoder via MistralForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 3,473 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "mistralai_mistral_large_instruct_2407_arch"
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-Nemo-Instruct-2407"
    ],
    "displayName": "Mistral Nemo 12B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Mistral Nemo 12B (mistralai/Mistral-Nemo-Instruct-2407) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 61,547 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "mistralai_mistral_nemo_instruct_2407_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 131072,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-Small-24B-Instruct-2501"
    ],
    "displayName": "Mistral Small 24B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Mistral Small 24B Instruct (mistralai/Mistral-Small-24B-Instruct-2501) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 77,965 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "mistralai_mistral_small_24b_instruct_2501_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 32768,
      "vocab": 131072,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "mistralai/Mixtral-8x22B-Instruct-v0.1"
    ],
    "displayName": "Mixtral 8x22B Instruct",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Mixtral 8x22B Instruct (mistralai/Mixtral-8x22B-Instruct-v0.1) implements Sparse Mixture-of-Experts LLM via MixtralForCausalLM (56 layers, D=6144; 30,565 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "mistralai_mixtral_8x22b_instruct_v0_1_arch",
      "hidden": 6144,
      "layers": 56,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 16384,
      "vocab": 32768,
      "contextLength": 65536,
      "experts": 8,
      "activeExperts": 2
    }
  },
  {
    "repoIds": [
      "mistralai/Mixtral-8x7B-Instruct-v0.1"
    ],
    "displayName": "Mixtral 8x7B Instruct",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Mixtral 8x7B Instruct (mistralai/Mixtral-8x7B-Instruct-v0.1) implements Sparse Mixture-of-Experts LLM via MixtralForCausalLM (32 layers, D=4096; 290,119 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "mistralai_mixtral_8x7b_instruct_v0_1_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 32000,
      "contextLength": 32768,
      "experts": 8,
      "activeExperts": 2
    }
  },
  {
    "repoIds": [
      "mixedbread-ai/mxbai-embed-large-v1"
    ],
    "displayName": "mxbai Embed Large v1",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "mxbai Embed Large v1 (mixedbread-ai/mxbai-embed-large-v1) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (24 layers, D=1024; 1,831,641 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "mixedbread_ai_mxbai_embed_large_v1_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "mixedbread-ai/mxbai-rerank-large-v1"
    ],
    "displayName": "mxbai-rerank-large-v1",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "mxbai-rerank-large-v1 (mixedbread-ai/mxbai-rerank-large-v1) implements Bidirectional Encoder (Post-LN / Classic) via DebertaV2ForSequenceClassification (24 layers, D=1024; 17,915 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "mixedbread_ai_mxbai_rerank_large_v1_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 128100,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "mlx-community/Llama-3.2-3B-Instruct-4bit"
    ],
    "displayName": "Llama-3.2-3B-Instruct-4bit",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-3.2-3B-Instruct-4bit (mlx-community/Llama-3.2-3B-Instruct-4bit) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=3072; 23,469 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "mlx_community_llama_3_2_3b_instruct_4bit_arch",
      "hidden": 3072,
      "layers": 28,
      "heads": 24,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 128256,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "mlx-community/Qwen3-8B-4bit"
    ],
    "displayName": "Qwen3-8B-4bit",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-8B-4bit (mlx-community/Qwen3-8B-4bit) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=4096; 32,068 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "mlx_community_qwen3_8b_4bit_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 151936,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "moonshotai/Kimi-K2-Base"
    ],
    "displayName": "Kimi K2",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "Kimi K2 (moonshotai/Kimi-K2-Base) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV3ForCausalLM (61 layers, D=7168; 11,585 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "moonshotai_kimi_k2_base_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 18432,
      "vocab": 163840,
      "contextLength": 131072,
      "experts": 384,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "moonshotai/Kimi-K2-Instruct"
    ],
    "displayName": "Kimi K2",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "Kimi K2 (moonshotai/Kimi-K2-Instruct) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV3ForCausalLM (61 layers, D=7168; 176,956 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "moonshotai_kimi_k2_instruct_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 18432,
      "vocab": 163840,
      "contextLength": 131072,
      "experts": 384,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "moonshotai/Kimi-K2-Thinking"
    ],
    "displayName": "Kimi-K2-Thinking",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "Kimi-K2-Thinking (moonshotai/Kimi-K2-Thinking) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV3ForCausalLM (61 layers, D=7168; 54,929 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "moonshotai_kimi_k2_thinking_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 18432,
      "vocab": 163840,
      "contextLength": 262144,
      "experts": 384,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "moonshotai/Kimi-K3.1-Pro"
    ],
    "displayName": "Kimi K3.1-Pro",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "Kimi K3.1-Pro (moonshotai/Kimi-K3.1-Pro) implements Multi-Head Latent Attention (MLA) MoE LLM via KimiK31ForConditionalGeneration (93 layers, D=7168; 162,313 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "moonshotai_kimi_k3_1_pro_arch",
      "hidden": 7168,
      "layers": 93,
      "heads": 96,
      "kvHeads": 96,
      "intermediate": 33792,
      "vocab": 163840,
      "contextLength": 1048576,
      "experts": 896
    }
  },
  {
    "repoIds": [
      "moonshotai/Kimi-K3"
    ],
    "displayName": "Kimi K3",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "Kimi K3 (moonshotai/Kimi-K3) implements Multi-Head Latent Attention (MLA) MoE LLM via KimiK3ForConditionalGeneration (93 layers, D=7168; 362,350 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "moonshotai_kimi_k3_arch",
      "hidden": 7168,
      "layers": 93,
      "heads": 96,
      "kvHeads": 96,
      "intermediate": 33792,
      "vocab": 163840,
      "contextLength": 1048576,
      "experts": 896
    }
  },
  {
    "repoIds": [
      "moonshotai/Kimi-Linear-48B-A3B-Base"
    ],
    "displayName": "Kimi Linear 48B-A3B",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "Kimi Linear 48B-A3B (moonshotai/Kimi-Linear-48B-A3B-Base) implements Hybrid Linear Attention + Causal GQA via KimiLinearForCausalLM (27 layers, D=2304; 5,349 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "moonshotai_kimi_linear_48b_a3b_base_arch",
      "hidden": 2304,
      "layers": 27,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 9216,
      "vocab": 163840,
      "contextLength": 1048576,
      "experts": 256
    }
  },
  {
    "repoIds": [
      "naver/splade-cocondenser-ensembledistil"
    ],
    "displayName": "SPLADE++",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "SPLADE++ (naver/splade-cocondenser-ensembledistil) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (12 layers, D=768; 351,687 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "naver_splade_cocondenser_ensembledistil_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "neuphonic/neutts-air"
    ],
    "displayName": "neutts-air",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "neutts-air (neuphonic/neutts-air) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 2,844 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "neuphonic_neutts_air_arch"
    }
  },
  {
    "repoIds": [
      "nferruz/ProtGPT2"
    ],
    "displayName": "ProtGPT2",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "ProtGPT2 (nferruz/ProtGPT2) implements Causal Dense LLM Decoder via GPT2LMHeadModel (36 layers, D=1280; 8,831 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nferruz_protgpt2_arch",
      "hidden": 1280,
      "layers": 36,
      "heads": 20,
      "vocab": 50257,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "nghuyong/ernie-2.0-base-en"
    ],
    "displayName": "ERNIE 2.0",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "ERNIE 2.0 (nghuyong/ernie-2.0-base-en) implements Bidirectional Encoder (Post-LN / Classic) via ErnieModel (12 layers, D=768; 631 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nghuyong_ernie_2_0_base_en_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "nlptown/bert-base-multilingual-uncased-sentiment"
    ],
    "displayName": "bert-base-multilingual-uncased-sentiment",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "bert-base-multilingual-uncased-sentiment (nlptown/bert-base-multilingual-uncased-sentiment) implements Bidirectional Encoder (Post-LN / Classic) via BertForSequenceClassification (12 layers, D=768; 450,656 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nlptown_bert_base_multilingual_uncased_sentiment_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 105879,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "nomic-ai/nomic-embed-text-v1.5"
    ],
    "displayName": "Nomic Embed Text v1.5",
    "extendsSubFamily": "text.encoder_only_rope",
    "curatedSummary": "Nomic Embed Text v1.5 (nomic-ai/nomic-embed-text-v1.5) implements Bidirectional RoPE Encoder via NomicBertModel (12 layers, D=768; 8,758,468 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "nomic_ai_nomic_embed_text_v1_5_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30528,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "nomic-ai/nomic-embed-text-v1"
    ],
    "displayName": "nomic-embed-text-v1",
    "extendsSubFamily": "text.encoder_only_rope",
    "curatedSummary": "nomic-embed-text-v1 (nomic-ai/nomic-embed-text-v1) implements Bidirectional RoPE Encoder via NomicBertModel (12 layers, D=768; 1,209,312 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "nomic_ai_nomic_embed_text_v1_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30528,
      "contextLength": 8192
    }
  }
])
