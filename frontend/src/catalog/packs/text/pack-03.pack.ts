import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "HuggingFaceH4/zephyr-7b-beta"
    ],
    "displayName": "Zephyr-7B-Beta",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Zephyr-7B-Beta (HuggingFaceH4/zephyr-7b-beta) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 50,956 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "huggingfaceh4_zephyr_7b_beta_arch",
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
      "HuggingFaceTB/SmolLM-135M-Instruct"
    ],
    "displayName": "SmolLM-135M",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "SmolLM-135M (HuggingFaceTB/SmolLM-135M-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=576; 41,062 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "huggingfacetb_smollm_135m_instruct_arch",
      "hidden": 576,
      "layers": 30,
      "heads": 9,
      "kvHeads": 3,
      "intermediate": 1536,
      "vocab": 49152,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "HuggingFaceTB/SmolLM-135M"
    ],
    "displayName": "SmolLM-135M",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "SmolLM-135M (HuggingFaceTB/SmolLM-135M) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=576; 213,694 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "huggingfacetb_smollm_135m_arch",
      "hidden": 576,
      "layers": 30,
      "heads": 9,
      "kvHeads": 3,
      "intermediate": 1536,
      "vocab": 49152,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "HuggingFaceTB/SmolLM2-1.7B-Instruct",
      "HuggingFaceTB/SmolLM2-1.7B"
    ],
    "displayName": "SmolLM2-1.7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "releaseYear": 2024,
    "paperUrl": "https://arxiv.org/abs/2502.02737",
    "curatedSummary": "24-layer on-device Transformer trained on 11T tokens using bias-free 32-head MHA/GQA attention, RMSNorm, RoPE (theta=130k), and SwiGLU MLP.",
    "verifiedSpecs": {
      "layers": 24,
      "d_model": 2048,
      "intermediate_size": 8192,
      "tied_embeddings": true,
      "hidden": 2048,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 8192,
      "vocab": 49152,
      "contextLength": 8192,
      "priority": "P2",
      "archKey": "huggingfacetb_smollm2_1_7b_instruct_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "v0.attention",
        "badge": "Zero-Bias Projections",
        "tooltip": "Pure linear W_Q, W_K, W_V projections with RoPE (no projection biases or QK-Norm)."
      },
      {
        "op": "annotateNode",
        "targetNodeId": "v0.ffn",
        "badge": "4x SwiGLU Expansion",
        "tooltip": "Expands d_model=2048 -> 8192 intermediate via parallel gate_proj and up_proj fused with SiLU."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SmolLM2-1.7B: Clean On-Device Transformer Backbone",
          "narration": "SmolLM2-1.7B demonstrates the clean bias-free pre-norm recipe: 24 uniform layers with RMSNorm, implicit RoPE embeddings, linear attention projections, and 4x SwiGLU FFNs.",
          "contrastTag": "1.7B Edge Scale"
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "smollm2.edge_efficiency",
          "title": "Bias-Free Linear Projections for Edge Runtimes",
          "preset": 2,
          "focusNodeIds": [
            "v0.attention",
            "v0.ffn"
          ],
          "narration": "Dropping attention/MLP biases and QK-Norm simplifies quantization and fused GEMM execution across edge CPUs and NPUs while relying on RMSNorm pre-normalization for training stability.",
          "contrastTag": "Quant-Friendly",
          "importance": 2
        }
      }
    ]
  },
  {
    "repoIds": [
      "HuggingFaceTB/SmolLM2-135M-Instruct"
    ],
    "displayName": "SmolLM2-135M-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "SmolLM2-135M-Instruct (HuggingFaceTB/SmolLM2-135M-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=576; 1,119,180 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "huggingfacetb_smollm2_135m_instruct_arch",
      "hidden": 576,
      "layers": 30,
      "heads": 9,
      "kvHeads": 3,
      "intermediate": 1536,
      "vocab": 49152,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "HuggingFaceTB/SmolLM2-360M-Instruct"
    ],
    "displayName": "SmolLM2-360M-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "SmolLM2-360M-Instruct (HuggingFaceTB/SmolLM2-360M-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=960; 224,328 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "huggingfacetb_smollm2_360m_instruct_arch",
      "hidden": 960,
      "layers": 32,
      "heads": 15,
      "kvHeads": 5,
      "intermediate": 2560,
      "vocab": 49152,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "HuggingFaceTB/SmolLM3-3B-Base"
    ],
    "displayName": "SmolLM3 3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "SmolLM3 3B (HuggingFaceTB/SmolLM3-3B-Base) implements Causal Dense LLM Decoder via SmolLM3ForCausalLM (36 layers, D=2048; 123,362 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "huggingfacetb_smollm3_3b_base_arch",
      "hidden": 2048,
      "layers": 36,
      "heads": 16,
      "kvHeads": 4,
      "intermediate": 11008,
      "vocab": 128256,
      "contextLength": 65536
    }
  },
  {
    "repoIds": [
      "HuggingFaceTB/SmolLM3-3B"
    ],
    "displayName": "SmolLM3-3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "SmolLM3-3B (HuggingFaceTB/SmolLM3-3B) implements Causal Dense LLM Decoder via SmolLM3ForCausalLM (36 layers, D=2048; 166,198 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "huggingfacetb_smollm3_3b_arch",
      "hidden": 2048,
      "layers": 36,
      "heads": 16,
      "kvHeads": 4,
      "intermediate": 11008,
      "vocab": 128256,
      "contextLength": 65536
    }
  },
  {
    "repoIds": [
      "InfiX-ai/InfiX-V1-base"
    ],
    "displayName": "InfiX-V1 209B-A14B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "InfiX-V1 209B-A14B (InfiX-ai/InfiX-V1-base) implements Causal Dense LLM Decoder via InfixV1ForCausalLM (42 layers, D=4096; 6,130 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "infix_ai_infix_v1_base_arch",
      "hidden": 4096,
      "layers": 42,
      "heads": 64,
      "kvHeads": 4,
      "intermediate": 15488,
      "vocab": 129280,
      "contextLength": 262144,
      "experts": 288,
      "activeExperts": 13
    }
  },
  {
    "repoIds": [
      "JetBrains/Mellum2-12B-A2.5B-Thinking"
    ],
    "displayName": "JetBrains Mellum2 Thinking 12B-A2.5B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "JetBrains Mellum2 Thinking 12B-A2.5B (JetBrains/Mellum2-12B-A2.5B-Thinking) implements Sparse Mixture-of-Experts LLM via MellumForCausalLM (28 layers, D=2304; 3,550 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "jetbrains_mellum2_12b_a2_5b_thinking_arch",
      "hidden": 2304,
      "layers": 28,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 7168,
      "vocab": 98304,
      "contextLength": 131072,
      "experts": 64,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "LGAI-EXAONE/EXAONE-3.5-7.8B-Instruct"
    ],
    "displayName": "EXAONE 3.5 7.8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "EXAONE 3.5 7.8B (LGAI-EXAONE/EXAONE-3.5-7.8B-Instruct) implements Causal Dense LLM Decoder via ExaoneForCausalLM (32 layers, D=4096; 367,748 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "lgai_exaone_exaone_3_5_7_8b_instruct_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 102400,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "LiquidAI/LFM2-1.2B"
    ],
    "displayName": "Liquid AI LFM2",
    "extendsSubFamily": "text.causal_conv_hybrid",
    "curatedSummary": "Liquid AI LFM2 (LiquidAI/LFM2-1.2B) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm2ForCausalLM (16 layers, D=2048; 17,166 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "liquidai_lfm2_1_2b_arch",
      "hidden": 2048,
      "layers": 16,
      "heads": 32,
      "kvHeads": 8,
      "vocab": 65536,
      "contextLength": 128000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers / 32 heads (8 KV)",
        "tooltip": "Liquid AI LFM2 (LiquidAI/LFM2-1.2B) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm2ForCausalLM (16 layers, D=2048; 17,166 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Liquid AI LFM2 Live Walkthrough",
          "narration": "Traces Liquid AI LFM2 across Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) (16 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "liquidai_lfm2_1_2b_arch.spotlight",
          "title": "Liquid AI LFM2: Token Embedding & Block Dispatcher",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = E[x_ids]",
          "narration": "Embeds discrete tokens for Liquid Foundation edge-optimized hybrid short-conv + attention architecture. Configured on Liquid AI LFM2 (D=2048).",
          "insightCallout": "Transforms activations along LFM EMBED inside Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3).",
          "contrastTag": "Liquid AI LFM2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "LiquidAI/LFM2.5-1.2B-Thinking"
    ],
    "displayName": "LFM2.5 1.2B",
    "extendsSubFamily": "text.causal_conv_hybrid",
    "curatedSummary": "LFM2.5 1.2B (LiquidAI/LFM2.5-1.2B-Thinking) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm2ForCausalLM (16 layers, D=2048; 7,188 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "liquidai_lfm2_5_1_2b_thinking_arch",
      "hidden": 2048,
      "layers": 16,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 65536,
      "contextLength": 128000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers / 32 heads (8 KV)",
        "tooltip": "LFM2.5 1.2B (LiquidAI/LFM2.5-1.2B-Thinking) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm2ForCausalLM (16 layers, D=2048; 7,188 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LFM2.5 1.2B Live Walkthrough",
          "narration": "Traces LFM2.5 1.2B across Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) (16 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "liquidai_lfm2_5_1_2b_thi.spotlight",
          "title": "LFM2.5 1.2B: Token Embedding & Block Dispatcher",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = E[x_ids]",
          "narration": "Embeds discrete tokens for Liquid Foundation edge-optimized hybrid short-conv + attention architecture. Configured on LFM2.5 1.2B (D=2048).",
          "insightCallout": "Transforms activations along LFM EMBED inside Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3).",
          "contrastTag": "LFM2.5 1.2B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "LiquidAI/LFM2.5-350M"
    ],
    "displayName": "LFM2.5 350M",
    "extendsSubFamily": "text.causal_conv_hybrid",
    "curatedSummary": "LFM2.5 350M (LiquidAI/LFM2.5-350M) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm2ForCausalLM (16 layers, D=1024; 47,988 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "liquidai_lfm2_5_350m_arch",
      "hidden": 1024,
      "layers": 16,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 6656,
      "vocab": 65536,
      "contextLength": 128000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers / 16 heads (8 KV)",
        "tooltip": "LFM2.5 350M (LiquidAI/LFM2.5-350M) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm2ForCausalLM (16 layers, D=1024; 47,988 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LFM2.5 350M Live Walkthrough",
          "narration": "Traces LFM2.5 350M across Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) (16 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "liquidai_lfm2_5_350m_arc.spotlight",
          "title": "LFM2.5 350M: Token Embedding & Block Dispatcher",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = E[x_ids]",
          "narration": "Embeds discrete tokens for Liquid Foundation edge-optimized hybrid short-conv + attention architecture. Configured on LFM2.5 350M (D=1024).",
          "insightCallout": "Transforms activations along LFM EMBED inside Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3).",
          "contrastTag": "LFM2.5 350M",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "LiquidAI/LFM2.5-8B-A1B"
    ],
    "displayName": "LFM2.5 8B-A1B",
    "extendsSubFamily": "text.causal_conv_hybrid",
    "curatedSummary": "LFM2.5 8B-A1B (LiquidAI/LFM2.5-8B-A1B) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm2MoeForCausalLM (24 layers, D=2048; 25,204 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "liquidai_lfm2_5_8b_a1b_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 7168,
      "vocab": 128000,
      "contextLength": 128000,
      "experts": 32,
      "activeExperts": 4
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 32 heads (8 KV)",
        "tooltip": "LFM2.5 8B-A1B (LiquidAI/LFM2.5-8B-A1B) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm2MoeForCausalLM (24 layers, D=2048; 25,204 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LFM2.5 8B-A1B Live Walkthrough",
          "narration": "Traces LFM2.5 8B-A1B across Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) (24 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "liquidai_lfm2_5_8b_a1b_a.spotlight",
          "title": "LFM2.5 8B-A1B: Token Embedding & Block Dispatcher",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = E[x_ids]",
          "narration": "Embeds discrete tokens for Liquid Foundation edge-optimized hybrid short-conv + attention architecture. Configured on LFM2.5 8B-A1B (D=2048).",
          "insightCallout": "Transforms activations along LFM EMBED inside Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3).",
          "contrastTag": "LFM2.5 8B-A1B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "LiquidAI/LFM3-1.7B"
    ],
    "displayName": "LFM3 1.7B",
    "extendsSubFamily": "text.causal_conv_hybrid",
    "curatedSummary": "LFM3 1.7B (LiquidAI/LFM3-1.7B) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm3ForCausalLM (24 layers, D=2048; 156,438 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "liquidai_lfm3_1_7b_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 16,
      "kvHeads": 4,
      "intermediate": 7680,
      "vocab": 128000,
      "contextLength": 262144
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads (4 KV)",
        "tooltip": "LFM3 1.7B (LiquidAI/LFM3-1.7B) implements Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) via Lfm3ForCausalLM (24 layers, D=2048; 156,438 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LFM3 1.7B Live Walkthrough",
          "narration": "Traces LFM3 1.7B across Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3) (24 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "liquidai_lfm3_1_7b_arch.spotlight",
          "title": "LFM3 1.7B: Token Embedding & Block Dispatcher",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = E[x_ids]",
          "narration": "Embeds discrete tokens for Liquid Foundation edge-optimized hybrid short-conv + attention architecture. Configured on LFM3 1.7B (D=2048).",
          "insightCallout": "Transforms activations along LFM EMBED inside Short-Convolution + GQA Hybrid LM (LFM2 / LFM2-MoE / LFM3).",
          "contrastTag": "LFM3 1.7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "MiniMaxAI/MiniMax-M1-80k"
    ],
    "displayName": "MiniMax-M1-80k",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "MiniMax-M1-80k (MiniMaxAI/MiniMax-M1-80k) implements Hybrid Linear Attention + Causal GQA via MiniMaxM1ForCausalLM (80 layers, D=6144; 2,144 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "minimaxai_minimax_m1_80k_arch",
      "hidden": 6144,
      "layers": 80,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 9216,
      "vocab": 200064,
      "contextLength": 10240000,
      "experts": 32,
      "activeExperts": 2
    }
  },
  {
    "repoIds": [
      "MiniMaxAI/MiniMax-M2.5"
    ],
    "displayName": "MiniMax M2.5 230B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "MiniMax M2.5 230B (MiniMaxAI/MiniMax-M2.5) implements Sparse Mixture-of-Experts LLM via MiniMaxM2ForCausalLM (62 layers, D=3072; 119,702 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "minimaxai_minimax_m2_5_arch",
      "hidden": 3072,
      "layers": 62,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 1536,
      "vocab": 200064,
      "contextLength": 196608,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "MiniMaxAI/MiniMax-M2.7"
    ],
    "displayName": "MiniMax M2.7 230B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "MiniMax M2.7 230B (MiniMaxAI/MiniMax-M2.7) implements Sparse Mixture-of-Experts LLM via MiniMaxM2ForCausalLM (62 layers, D=3072; 119,614 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "minimaxai_minimax_m2_7_arch",
      "hidden": 3072,
      "layers": 62,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 1536,
      "vocab": 200064,
      "contextLength": 204800,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "MiniMaxAI/MiniMax-M2"
    ],
    "displayName": "MiniMax M2 230B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "MiniMax M2 230B (MiniMaxAI/MiniMax-M2) implements Sparse Mixture-of-Experts LLM via MiniMaxM2ForCausalLM (62 layers, D=3072; 96,790 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "minimaxai_minimax_m2_arch",
      "hidden": 3072,
      "layers": 62,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 1536,
      "vocab": 200064,
      "contextLength": 196608,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "MiniMaxAI/MiniMax-Text-01"
    ],
    "displayName": "MiniMax-Text-01",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "MiniMax-Text-01 (MiniMaxAI/MiniMax-Text-01) implements Hybrid Linear Attention + Causal GQA via MiniMaxText01ForCausalLM (80 layers, D=6144; 2,970 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "minimaxai_minimax_text_01_arch",
      "hidden": 6144,
      "layers": 80,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 9216,
      "vocab": 200064,
      "contextLength": 10240000,
      "experts": 32,
      "activeExperts": 2
    }
  },
  {
    "repoIds": [
      "MoritzLaurer/DeBERTa-v3-base-mnli-fever-anli"
    ],
    "displayName": "DeBERTa-v3-base-mnli-fever-anli",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "DeBERTa-v3-base-mnli-fever-anli (MoritzLaurer/DeBERTa-v3-base-mnli-fever-anli) implements Bidirectional Encoder (Post-LN / Classic) via DebertaV2ForSequenceClassification (12 layers, D=768; 738,517 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "moritzlaurer_deberta_v3_base_mnli_fever_anli_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 128100,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "NX-AI/xLSTM-7b"
    ],
    "displayName": "xLSTM-7B",
    "extendsSubFamily": "text.linear_rnn_xlstm",
    "curatedSummary": "xLSTM-7B (NX-AI/xLSTM-7b) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via xLSTMForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 2,149 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nx_ai_xlstm_7b_arch",
      "heads": 8,
      "vocab": 50304
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Linear RNN & Matrix / 8 heads",
        "tooltip": "xLSTM-7B (NX-AI/xLSTM-7b) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via xLSTMForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 2,149 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "xLSTM-7B Live Walkthrough",
          "narration": "Traces xLSTM-7B across Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nx_ai_xlstm_7b_arch.spotlight",
          "title": "xLSTM-7B: Token Embedding + Token-Shift Mix",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_mix = mu * x_t + (1 - mu) * x_{t-1}",
          "narration": "Embeds tokens and blends adjacent timestep vectors (RWKV token shift or causal Conv1D stem) prior to linear recurrence. Configured on xLSTM-7B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TOKEN SHIFT inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma).",
          "contrastTag": "xLSTM-7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "NaiveAI/Naive-N0.5-Flash"
    ],
    "displayName": "Naive-N0.5-Flash 309B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Naive-N0.5-Flash 309B (NaiveAI/Naive-N0.5-Flash) implements Causal Dense LLM Decoder via NaiveN05FlashForCausalLM (48 layers, D=4096; 26,436 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "naiveai_naive_n0_5_flash_arch",
      "hidden": 4096,
      "layers": 48,
      "heads": 64,
      "kvHeads": 4,
      "intermediate": 16384,
      "vocab": 152576,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "Nanbeige/Nanbeige4-3B-Base"
    ],
    "displayName": "Nanbeige 4.1 3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Nanbeige 4.1 3B (Nanbeige/Nanbeige4-3B-Base) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=2560; 1,057 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nanbeige_nanbeige4_3b_base_arch",
      "hidden": 2560,
      "layers": 32,
      "heads": 20,
      "kvHeads": 4,
      "intermediate": 10496,
      "vocab": 166144,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Nanbeige/Nanbeige4.2-3B"
    ],
    "displayName": "Nanbeige 4.2 3B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Nanbeige 4.2 3B (Nanbeige/Nanbeige4.2-3B) implements Sparse Mixture-of-Experts LLM via NanbeigeForCausalLM (22 layers, D=3072; 11,146 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nanbeige_nanbeige4_2_3b_arch",
      "hidden": 3072,
      "layers": 22,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 10752,
      "vocab": 166144,
      "contextLength": 262144
    }
  },
  {
    "repoIds": [
      "Nanbeige/Nanbeige4.3-33B"
    ],
    "displayName": "Nanbeige 4.3 33B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Nanbeige 4.3 33B (Nanbeige/Nanbeige4.3-33B) implements Causal Dense LLM Decoder via LlamaForCausalLM (52 layers, D=7168; 12,389 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nanbeige_nanbeige4_3_33b_arch",
      "hidden": 7168,
      "layers": 52,
      "heads": 56,
      "kvHeads": 8,
      "intermediate": 22016,
      "vocab": 166912,
      "contextLength": 524288
    }
  },
  {
    "repoIds": [
      "Nanbeige/Nanbeige4.3-3B"
    ],
    "displayName": "Nanbeige4.3-3B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Nanbeige4.3-3B (Nanbeige/Nanbeige4.3-3B) implements Sparse Mixture-of-Experts LLM via NanbeigeForCausalLM (22 layers, D=3072; 10,420 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nanbeige_nanbeige4_3_3b_arch",
      "hidden": 3072,
      "layers": 22,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 10752,
      "vocab": 166144,
      "contextLength": 524288
    }
  }
])
