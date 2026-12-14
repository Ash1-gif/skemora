import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "NousResearch/Arete-27B"
    ],
    "displayName": "Nous Research Arete 27B",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "Nous Research Arete 27B (NousResearch/Arete-27B) implements Hybrid Linear Attention + Causal GQA via Qwen3_5ForConditionalGeneration (64 layers, D=5120; 19,973 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nousresearch_arete_27b_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 24,
      "kvHeads": 4,
      "intermediate": 17408,
      "vocab": 248320,
      "contextLength": 262144
    }
  },
  {
    "repoIds": [
      "NousResearch/Hermes-2-Pro-Llama-3-8B"
    ],
    "displayName": "Hermes-2-Pro-Llama-3-8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Hermes-2-Pro-Llama-3-8B (NousResearch/Hermes-2-Pro-Llama-3-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 3,365 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nousresearch_hermes_2_pro_llama_3_8b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 128288,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "NousResearch/Hermes-3-Llama-3.1-70B"
    ],
    "displayName": "Hermes 3 Llama 3.1 70B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Hermes 3 Llama 3.1 70B (NousResearch/Hermes-3-Llama-3.1-70B) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 2,669 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nousresearch_hermes_3_llama_3_1_70b_arch",
      "hidden": 8192,
      "layers": 80,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 28672,
      "vocab": 128256,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "NousResearch/Hermes-3-Llama-3.1-8B"
    ],
    "displayName": "Nous Hermes 3 Llama-3.1 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Nous Hermes 3 Llama-3.1 8B (NousResearch/Hermes-3-Llama-3.1-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 336,352 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nousresearch_hermes_3_llama_3_1_8b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 128256,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "NousResearch/Nous-Hermes-2-Mixtral-8x7B-DPO"
    ],
    "displayName": "Nous-Hermes-2-Mixtral-8x7B-DPO",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Nous-Hermes-2-Mixtral-8x7B-DPO (NousResearch/Nous-Hermes-2-Mixtral-8x7B-DPO) implements Sparse Mixture-of-Experts LLM via MixtralForCausalLM (32 layers, D=4096; 74,413 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nousresearch_nous_hermes_2_mixtral_8x7b_dpo_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 32002,
      "contextLength": 32768,
      "experts": 8,
      "activeExperts": 2
    }
  },
  {
    "repoIds": [
      "OVHaiLLM/Olala-v1.0-mini-7A1B"
    ],
    "displayName": "Olala v1.0 Mini 7A1B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Olala v1.0 Mini 7A1B (OVHaiLLM/Olala-v1.0-mini-7A1B) implements Sparse Mixture-of-Experts LLM via OlalaForCausalLM (36 layers, D=1536; 69,504 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ovhaillm_olala_v1_0_mini_7a1b_arch",
      "hidden": 1536,
      "layers": 36,
      "heads": 48,
      "intermediate": 3840,
      "vocab": 151936,
      "contextLength": 100000,
      "experts": 256,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "OuteAI/OuteTTS-0.3-500M"
    ],
    "displayName": "OuteTTS",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OuteTTS (OuteAI/OuteTTS-0.3-500M) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (24 layers, D=896; 945 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "outeai_outetts_0_3_500m_arch",
      "hidden": 896,
      "layers": 24,
      "heads": 14,
      "kvHeads": 2,
      "intermediate": 4864,
      "vocab": 157696,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Phind/Phind-CodeLlama-34B-v2"
    ],
    "displayName": "Phind-CodeLlama 34B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Phind-CodeLlama 34B (Phind/Phind-CodeLlama-34B-v2) implements Causal Dense LLM Decoder via LlamaForCausalLM (48 layers, D=8192; 789 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "phind_phind_codellama_34b_v2_arch",
      "hidden": 8192,
      "layers": 48,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 22016,
      "vocab": 32000,
      "contextLength": 16384
    }
  },
  {
    "repoIds": [
      "PrimeIntellect/INTELLECT-3"
    ],
    "displayName": "P1 (Shared Key)",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "P1 (Shared Key) (PrimeIntellect/INTELLECT-3) implements Sparse Mixture-of-Experts LLM via Glm4MoeForCausalLM (46 layers, D=4096; 762 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "primeintellect_intellect_3_arch",
      "hidden": 4096,
      "layers": 46,
      "heads": 96,
      "kvHeads": 8,
      "intermediate": 10944,
      "vocab": 151552,
      "contextLength": 131072,
      "experts": 128,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "ProsusAI/finbert"
    ],
    "displayName": "finbert",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "finbert (ProsusAI/finbert) implements Bidirectional Encoder (Post-LN / Classic) via BertForSequenceClassification (12 layers, D=768; 3,152,593 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "prosusai_finbert_arch",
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
      "Qwen/QwQ-32B"
    ],
    "displayName": "QwQ-32B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "QwQ-32B (Qwen/QwQ-32B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (64 layers, D=5120; 31,107 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwq_32b_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 40,
      "kvHeads": 8,
      "intermediate": 27648,
      "vocab": 152064,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen-72B"
    ],
    "displayName": "Qwen-72B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen-72B (Qwen/Qwen-72B) implements Causal Dense LLM Decoder via QWenLMHeadModel (80 layers, D=8192; 2,212 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "qwen_qwen_72b_arch",
      "hidden": 8192,
      "layers": 80,
      "heads": 64,
      "intermediate": 49152,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen-7B"
    ],
    "displayName": "Qwen-7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen-7B (Qwen/Qwen-7B) implements Causal Dense LLM Decoder via QWenLMHeadModel (32 layers, D=4096; 28,480 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen_7b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "intermediate": 22016,
      "vocab": 151936,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen-VL-Chat"
    ],
    "displayName": "Qwen-VL-Chat",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen-VL-Chat (Qwen/Qwen-VL-Chat) implements Causal Dense LLM Decoder via QWenLMHeadModel (32 layers, D=4096; 18,721 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen_vl_chat_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "intermediate": 22016,
      "vocab": 151936,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen1.5-7B-Chat"
    ],
    "displayName": "Qwen1.5-7B-Chat",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen1.5-7B-Chat (Qwen/Qwen1.5-7B-Chat) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (32 layers, D=4096; 10,983 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "qwen_qwen1_5_7b_chat_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 151936,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2-7B-Instruct"
    ],
    "displayName": "Qwen2-7B-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2-7B-Instruct (Qwen/Qwen2-7B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 187,500 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen2_7b_instruct_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-0.5B-Instruct"
    ],
    "displayName": "Qwen2.5-0.5B-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-0.5B-Instruct (Qwen/Qwen2.5-0.5B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (24 layers, D=896; 3,396,934 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen2_5_0_5b_instruct_arch",
      "hidden": 896,
      "layers": 24,
      "heads": 14,
      "kvHeads": 2,
      "intermediate": 4864,
      "vocab": 151936,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-1.5B-Instruct",
      "Qwen/Qwen2.5-1.5B"
    ],
    "displayName": "Qwen2.5-1.5B-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "releaseYear": 2024,
    "paperUrl": "https://arxiv.org/abs/2412.15115",
    "curatedSummary": "Compact 28-layer dense Qwen2.5 causal LLM featuring 12Q:2KV Grouped-Query Attention with QKV additive biases and 8960-wide SwiGLU FFN.",
    "verifiedSpecs": {
      "layers": 28,
      "q_heads": 12,
      "kv_heads": 2,
      "tied_embeddings": true,
      "hidden": 1536,
      "heads": 12,
      "kvHeads": 2,
      "intermediate": 8960,
      "vocab": 151936,
      "contextLength": 32768,
      "priority": "P1",
      "archKey": "qwen_qwen2_5_1_5b_instruct_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "v0.attention",
        "badge": "QKV Bias Enabled",
        "tooltip": "Unlike Llama/Qwen3, Qwen2.5 retains learned bias vectors on q_proj, k_proj, and v_proj to stabilize attention sinks across long contexts.",
        "formulaLatex": "Q = x W_Q + b_Q,\\; K = x W_K + b_K,\\; V = x W_V + b_V"
      },
      {
        "op": "annotateNode",
        "targetNodeId": "head",
        "badge": "6:1 GQA KV Compression"
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen2.5-1.5B-Instruct: Compact GQA + QKV Bias",
          "narration": "Qwen2.5-1.5B pairs a 151,936-token vocabulary with 28 uniform Transformer blocks using 6:1 Grouped-Query Attention (12 query heads sharing 2 KV heads) and explicit Q/K/V biases.",
          "contrastTag": "6:1 KV Savings"
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen25.qkv_bias",
          "title": "Explicit Q/K/V Attention Biases",
          "preset": 3,
          "focusNodeIds": [
            "v0.attention"
          ],
          "formulaLatex": "Q = xW_Q + b_Q,\\quad K = xW_K + b_K",
          "narration": "Every Qwen2.5 attention layer carries learned projection bias tensors (q_proj.bias, k_proj.bias, v_proj.bias) that act as an implicit attention-sink anchor during length extrapolation.",
          "contrastTag": "Qwen2.5 Signature",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-14B-Instruct"
    ],
    "displayName": "Qwen2.5-14B-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-14B-Instruct (Qwen/Qwen2.5-14B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (48 layers, D=5120; 329,201 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen2_5_14b_instruct_arch",
      "hidden": 5120,
      "layers": 48,
      "heads": 40,
      "kvHeads": 8,
      "intermediate": 13824,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-32B-Instruct"
    ],
    "displayName": "Qwen2.5-32B-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-32B-Instruct (Qwen/Qwen2.5-32B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (64 layers, D=5120; 530,761 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen2_5_32b_instruct_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 40,
      "kvHeads": 8,
      "intermediate": 27648,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-3B-Instruct"
    ],
    "displayName": "Qwen2.5-3B-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-3B-Instruct (Qwen/Qwen2.5-3B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (36 layers, D=2048; 2,148,076 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen2_5_3b_instruct_arch",
      "hidden": 2048,
      "layers": 36,
      "heads": 16,
      "kvHeads": 2,
      "intermediate": 11008,
      "vocab": 151936,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-72B-Instruct"
    ],
    "displayName": "Qwen2.5-72B-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-72B-Instruct (Qwen/Qwen2.5-72B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (80 layers, D=8192; 166,099 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen2_5_72b_instruct_arch",
      "hidden": 8192,
      "layers": 80,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 29568,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-7B-Instruct-AWQ"
    ],
    "displayName": "Qwen2.5-7B-Instruct-AWQ",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-7B-Instruct-AWQ (Qwen/Qwen2.5-7B-Instruct-AWQ) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 1,050,650 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen2_5_7b_instruct_awq_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-7B-Instruct"
    ],
    "displayName": "Qwen2.5 Dense (0.5B-72B)",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5 Dense (0.5B-72B) (Qwen/Qwen2.5-7B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 4,959,006 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen2_5_7b_instruct_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-Coder-32B-Instruct"
    ],
    "displayName": "Qwen2.5-Coder 32B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-Coder 32B (Qwen/Qwen2.5-Coder-32B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (64 layers, D=5120; 418,933 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen2_5_coder_32b_instruct_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 40,
      "kvHeads": 8,
      "intermediate": 27648,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-Coder-3B"
    ],
    "displayName": "VibeThinker-3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "VibeThinker-3B (Qwen/Qwen2.5-Coder-3B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (36 layers, D=2048; 15,394 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen2_5_coder_3b_arch",
      "hidden": 2048,
      "layers": 36,
      "heads": 16,
      "kvHeads": 2,
      "intermediate": 11008,
      "vocab": 151936,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-Coder-7B-Instruct"
    ],
    "displayName": "Qwen2.5-Coder 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-Coder 7B (Qwen/Qwen2.5-Coder-7B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 1,219,753 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen2_5_coder_7b_instruct_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-Math-72B-Instruct"
    ],
    "displayName": "Qwen2.5-Math 72B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-Math 72B (Qwen/Qwen2.5-Math-72B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (80 layers, D=8192; 1,354 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "qwen_qwen2_5_math_72b_instruct_arch",
      "hidden": 8192,
      "layers": 80,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 29568,
      "vocab": 152064,
      "contextLength": 4096
    }
  }
])
