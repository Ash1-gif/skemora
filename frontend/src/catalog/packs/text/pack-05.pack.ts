import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "Qwen/Qwen2.5-Math-7B-Instruct"
    ],
    "displayName": "Qwen2.5-Math 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-Math 7B (Qwen/Qwen2.5-Math-7B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 34,288 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen2_5_math_7b_instruct_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-0.6B-Base"
    ],
    "displayName": "Qwen3 0.6B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3 0.6B (Qwen/Qwen3-0.6B-Base) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (28 layers, D=1024; 513,375 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen3_0_6b_base_arch",
      "hidden": 1024,
      "layers": 28,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 3072,
      "vocab": 151936,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-0.6B"
    ],
    "displayName": "Qwen3-0.6B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-0.6B (Qwen/Qwen3-0.6B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (28 layers, D=1024; 11,808,063 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "qwen_qwen3_0_6b_arch",
      "hidden": 1024,
      "layers": 28,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 3072,
      "vocab": 151936,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-1.7B"
    ],
    "displayName": "Qwen3-1.7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-1.7B (Qwen/Qwen3-1.7B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (28 layers, D=2048; 1,902,688 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_1_7b_arch",
      "hidden": 2048,
      "layers": 28,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 6144,
      "vocab": 151936,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-14B"
    ],
    "displayName": "Qwen3-14B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-14B (Qwen/Qwen3-14B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (40 layers, D=5120; 12,686,084 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "qwen_qwen3_14b_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "kvHeads": 8,
      "intermediate": 17408,
      "vocab": 151936,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-235B-A22B"
    ],
    "displayName": "Qwen3 235B-A22B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Qwen3 235B-A22B (Qwen/Qwen3-235B-A22B) implements Sparse Mixture-of-Experts LLM via Qwen3MoeForCausalLM (94 layers, D=4096; 183,116 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen3_235b_a22b_arch",
      "hidden": 4096,
      "layers": 94,
      "heads": 64,
      "kvHeads": 4,
      "intermediate": 12288,
      "vocab": 151936,
      "contextLength": 40960,
      "experts": 128,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-30B-A3B-Instruct-2507",
      "Qwen/Qwen3-30B-A3B"
    ],
    "displayName": "Qwen3-30B-A3B",
    "extendsSubFamily": "qwen3_moe_qk_norm",
    "releaseYear": 2025,
    "paperUrl": "https://arxiv.org/abs/2505.09388",
    "curatedSummary": "48-layer sparse MoE LLM (30.5B total / 3.3B active per token) combining QK-Norm stabilized GQA with 128 fine-grained routed experts (Top-8 active) and zero shared expert.",
    "verifiedSpecs": {
      "layers": 48,
      "routed_experts": 128,
      "shared_experts": 0,
      "top_k": 8,
      "hidden": 2048,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 6144,
      "vocab": 151936,
      "contextLength": 262144,
      "experts": 128,
      "activeExperts": 8,
      "priority": "P2",
      "archKey": "qwen_qwen3_30b_a3b_instruct_2507_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "v0.attention",
        "badge": "QK-Norm + Bias-Free GQA",
        "tooltip": "Applies RMSNorm to per-head Q and K vectors prior to RoPE rotation; removes QKV biases."
      },
      {
        "op": "annotateNode",
        "targetNodeId": "v0.ffn",
        "badge": "128 Routed Experts (Top-8)",
        "tooltip": "Every layer activates 8 of 128 specialized SwiGLU experts per token (~3.3B active parameters)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen3-30B-A3B: 30.5B Capacity at 3.3B Compute",
          "narration": "Qwen3-30B-A3B allocates 48 sparse MoE layers with 128 fine-grained routed experts and Top-8 routing, cutting per-token FLOPs to ~11% of total parameters while preserving high reasoning capacity.",
          "contrastTag": "Top-8 / 128 MoE"
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen3_moe.qk_norm_spotlight",
          "title": "QK-Norm Replaces QKV Biases Across 48 MoE Layers",
          "preset": 3,
          "focusNodeIds": [
            "v0.attention",
            "v0.ffn"
          ],
          "formulaLatex": "Q = \\mathrm{RMSNorm}(xW_Q),\\quad K = \\mathrm{RMSNorm}(xW_K)",
          "narration": "Replacing Qwen2.5 projection biases with per-head QK-Norm stabilizes attention logits at scale alongside unshared 128-expert Top-8 sparse SwiGLU routing.",
          "contrastTag": "Qwen3 Architecture",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen3-30B-A3B",
      "Qwen/Qwen3-30B-A3B-Instruct-2507"
    ],
    "displayName": "Qwen3-30B-A3B",
    "extendsSubFamily": "qwen3_moe_qk_norm",
    "releaseYear": 2025,
    "paperUrl": "https://arxiv.org/abs/2505.09388",
    "curatedSummary": "48-layer sparse MoE LLM (30.5B total / 3.3B active per token) combining QK-Norm stabilized GQA with 128 fine-grained routed experts (Top-8 active) and zero shared expert.",
    "verifiedSpecs": {
      "layers": 48,
      "routed_experts": 128,
      "shared_experts": 0,
      "top_k": 8,
      "hidden": 2048,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 6144,
      "vocab": 151936,
      "contextLength": 40960,
      "experts": 128,
      "activeExperts": 8,
      "priority": "P1",
      "archKey": "qwen_qwen3_30b_a3b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "v0.attention",
        "badge": "QK-Norm + Bias-Free GQA",
        "tooltip": "Applies RMSNorm to per-head Q and K vectors prior to RoPE rotation; removes QKV biases."
      },
      {
        "op": "annotateNode",
        "targetNodeId": "v0.ffn",
        "badge": "128 Routed Experts (Top-8)",
        "tooltip": "Every layer activates 8 of 128 specialized SwiGLU experts per token (~3.3B active parameters)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen3-30B-A3B: 30.5B Capacity at 3.3B Compute",
          "narration": "Qwen3-30B-A3B allocates 48 sparse MoE layers with 128 fine-grained routed experts and Top-8 routing, cutting per-token FLOPs to ~11% of total parameters while preserving high reasoning capacity.",
          "contrastTag": "Top-8 / 128 MoE"
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen3_moe.qk_norm_spotlight",
          "title": "QK-Norm Replaces QKV Biases Across 48 MoE Layers",
          "preset": 3,
          "focusNodeIds": [
            "v0.attention",
            "v0.ffn"
          ],
          "formulaLatex": "Q = \\mathrm{RMSNorm}(xW_Q),\\quad K = \\mathrm{RMSNorm}(xW_K)",
          "narration": "Replacing Qwen2.5 projection biases with per-head QK-Norm stabilizes attention logits at scale alongside unshared 128-expert Top-8 sparse SwiGLU routing.",
          "contrastTag": "Qwen3 Architecture",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen3-32B"
    ],
    "displayName": "Qwen3 32B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3 32B (Qwen/Qwen3-32B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (64 layers, D=5120; 4,395,397 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_32b_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 25600,
      "vocab": 151936,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-4B-Instruct-2507"
    ],
    "displayName": "Qwen3-4B-Instruct-2507",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-4B-Instruct-2507 (Qwen/Qwen3-4B-Instruct-2507) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=2560; 16,865,576 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "qwen_qwen3_4b_instruct_2507_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 9728,
      "vocab": 151936,
      "contextLength": 262144
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-4B-Thinking-2507"
    ],
    "displayName": "Qwen3-4B-Thinking-2507",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-4B-Thinking-2507 (Qwen/Qwen3-4B-Thinking-2507) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=2560; 171,161 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen3_4b_thinking_2507_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 9728,
      "vocab": 151936,
      "contextLength": 262144
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-4B"
    ],
    "displayName": "Qwen3 4B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3 4B (Qwen/Qwen3-4B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=2560; 3,343,289 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_4b_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 9728,
      "vocab": 151936,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-8B"
    ],
    "displayName": "Qwen3 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3 8B (Qwen/Qwen3-8B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=4096; 5,334,320 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_8b_arch",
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
      "Qwen/Qwen3-Coder-30B-A3B-Instruct"
    ],
    "displayName": "Qwen3 Coder Flash 30B-A3B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Qwen3 Coder Flash 30B-A3B (Qwen/Qwen3-Coder-30B-A3B-Instruct) implements Sparse Mixture-of-Experts LLM via Qwen3MoeForCausalLM (48 layers, D=2048; 1,717,867 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_coder_30b_a3b_instruct_arch",
      "hidden": 2048,
      "layers": 48,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 6144,
      "vocab": 151936,
      "contextLength": 262144,
      "experts": 128,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-Coder-480B-A35B-Instruct"
    ],
    "displayName": "Qwen3-Coder",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Qwen3-Coder (Qwen/Qwen3-Coder-480B-A35B-Instruct) implements Sparse Mixture-of-Experts LLM via Qwen3MoeForCausalLM (62 layers, D=6144; 51,193 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen3_coder_480b_a35b_instruct_arch",
      "hidden": 6144,
      "layers": 62,
      "heads": 96,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 151936,
      "contextLength": 262144,
      "experts": 160,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-Embedding-0.6B"
    ],
    "displayName": "Qwen3 Embedding 0.6B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3 Embedding 0.6B (Qwen/Qwen3-Embedding-0.6B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (28 layers, D=1024; 4,876,945 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_embedding_0_6b_arch",
      "hidden": 1024,
      "layers": 28,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 3072,
      "vocab": 151669,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-Embedding-4B"
    ],
    "displayName": "Qwen3-Embedding-4B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-Embedding-4B (Qwen/Qwen3-Embedding-4B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=2560; 1,605,690 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_embedding_4b_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 9728,
      "vocab": 151665,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-Embedding-8B"
    ],
    "displayName": "Qwen3-Embedding-8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-Embedding-8B (Qwen/Qwen3-Embedding-8B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=4096; 1,814,381 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_embedding_8b_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 151665,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-Next-80B-A3B-Instruct"
    ],
    "displayName": "Qwen3 Next 80B-A3B",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "Qwen3 Next 80B-A3B (Qwen/Qwen3-Next-80B-A3B-Instruct) implements Hybrid Linear Attention + Causal GQA via Qwen3NextForCausalLM (48 layers, D=2048; 121,339 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen3_next_80b_a3b_instruct_arch",
      "hidden": 2048,
      "layers": 48,
      "heads": 16,
      "kvHeads": 2,
      "intermediate": 5120,
      "vocab": 151936,
      "contextLength": 262144,
      "experts": 512,
      "activeExperts": 10
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-Reranker-0.6B"
    ],
    "displayName": "Qwen3 Reranker 0.6B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3 Reranker 0.6B (Qwen/Qwen3-Reranker-0.6B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (28 layers, D=1024; 1,119,160 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_reranker_0_6b_arch",
      "hidden": 1024,
      "layers": 28,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 3072,
      "vocab": 151669,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-Reranker-4B"
    ],
    "displayName": "Qwen3-Reranker-4B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-Reranker-4B (Qwen/Qwen3-Reranker-4B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=2560; 2,223,689 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_reranker_4b_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 9728,
      "vocab": 151669,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-Reranker-8B"
    ],
    "displayName": "Qwen3-Reranker-8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-Reranker-8B (Qwen/Qwen3-Reranker-8B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=4096; 57,596 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen3_reranker_8b_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 151669,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3.5-0.8B"
    ],
    "displayName": "Qwen3.5-0.8B",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "Qwen3.5-0.8B (Qwen/Qwen3.5-0.8B) implements Hybrid Linear Attention + Causal GQA via Qwen3_5ForConditionalGeneration (24 layers, D=1024; 1,769,781 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_5_0_8b_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 8,
      "kvHeads": 2,
      "intermediate": 3584,
      "vocab": 248320,
      "contextLength": 262144
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3.5-397B-A17B"
    ],
    "displayName": "Qwen3.5 397B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Qwen3.5 397B (Qwen/Qwen3.5-397B-A17B) implements Sparse Mixture-of-Experts LLM via Qwen3_5MoeForConditionalGeneration (60 layers, D=4096; 118,211 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen3_5_397b_a17b_arch",
      "hidden": 4096,
      "layers": 60,
      "heads": 32,
      "kvHeads": 2,
      "intermediate": 4304,
      "vocab": 248320,
      "contextLength": 262144,
      "experts": 512,
      "activeExperts": 10
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3.5-4B"
    ],
    "displayName": "DR-Tulu2 4B",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "DR-Tulu2 4B (Qwen/Qwen3.5-4B) implements Hybrid Linear Attention + Causal GQA via Qwen3_5ForConditionalGeneration (32 layers, D=2560; 3,458,573 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_5_4b_arch",
      "hidden": 2560,
      "layers": 32,
      "heads": 16,
      "kvHeads": 4,
      "intermediate": 9216,
      "vocab": 248320,
      "contextLength": 262144
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3.6-27B"
    ],
    "displayName": "Qwen3.6 27B",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "Qwen3.6 27B (Qwen/Qwen3.6-27B) implements Hybrid Linear Attention + Causal GQA via Qwen3_5ForConditionalGeneration (64 layers, D=5120; 1,542,282 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_6_27b_arch",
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
      "Qwen/Qwen3.6-35B-A3B"
    ],
    "displayName": "Qwen3.6 35B-A3B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Qwen3.6 35B-A3B (Qwen/Qwen3.6-35B-A3B) implements Sparse Mixture-of-Experts LLM via Qwen3_5MoeForConditionalGeneration (40 layers, D=2048; 3,214,142 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_6_35b_a3b_arch",
      "hidden": 2048,
      "layers": 40,
      "heads": 16,
      "kvHeads": 2,
      "intermediate": 4304,
      "vocab": 248320,
      "contextLength": 262144,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3.8-27B"
    ],
    "displayName": "Qwen3.8 27B",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "Qwen3.8 27B (Qwen/Qwen3.8-27B) implements Hybrid Linear Attention + Causal GQA via Qwen3_5ForConditionalGeneration (64 layers, D=5120; 3,980,133 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_8_27b_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 24,
      "kvHeads": 4,
      "intermediate": 17408,
      "vocab": 248320,
      "contextLength": 262144
    }
  }
])
