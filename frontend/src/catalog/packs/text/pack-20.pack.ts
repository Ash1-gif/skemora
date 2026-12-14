import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "unsloth/gpt-oss-20b-GGUF"
    ],
    "displayName": "gpt-oss-20b-GGUF",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "gpt-oss-20b-GGUF (unsloth/gpt-oss-20b-GGUF) implements Sparse Mixture-of-Experts LLM via GptOssForCausalLM (24 layers, D=2880; 553,826 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "unsloth_gpt_oss_20b_gguf_arch",
      "hidden": 2880,
      "layers": 24,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 2880,
      "vocab": 201088,
      "contextLength": 131072,
      "experts": 32,
      "activeExperts": 4
    }
  },
  {
    "repoIds": [
      "upstage/SOLAR-10.7B-Instruct-v1.0"
    ],
    "displayName": "Solar 10.7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Solar 10.7B (upstage/SOLAR-10.7B-Instruct-v1.0) implements Causal Dense LLM Decoder via LlamaForCausalLM (48 layers, D=4096; 31,554 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "upstage_solar_10_7b_instruct_v1_0_arch",
      "hidden": 4096,
      "layers": 48,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 32000,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "upstage/Solar-Open2-250B"
    ],
    "displayName": "Solar Open 2",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Solar Open 2 (upstage/Solar-Open2-250B) implements Sparse Mixture-of-Experts LLM via SolarOpen2ForCausalLM (48 layers, D=4096; 40,623 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "upstage_solar_open2_250b_arch",
      "hidden": 4096,
      "layers": 48,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 10240,
      "vocab": 196608,
      "contextLength": 1048576,
      "experts": 320,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "upstage/solar-pro-preview-instruct"
    ],
    "displayName": "Solar Pro",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Solar Pro (upstage/solar-pro-preview-instruct) implements Sparse Mixture-of-Experts LLM via SolarForCausalLM (64 layers, D=5120; 4,427 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "upstage_solar_pro_preview_instruct_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 40,
      "kvHeads": 10,
      "intermediate": 17920,
      "vocab": 32128,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "xai-org/grok-1"
    ],
    "displayName": "Grok-1 (Open Weights)",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Grok-1 (Open Weights) (xai-org/grok-1) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 1,586 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "xai_org_grok_1_arch"
    }
  },
  {
    "repoIds": [
      "xlnet/xlnet-base-cased"
    ],
    "displayName": "XLNet",
    "extendsSubFamily": "text.permutation_lm",
    "curatedSummary": "XLNet (xlnet/xlnet-base-cased) implements Two-Stream Segment-Recurrent Permutation LM (XLNet) via XLNetLMHeadModel (12 layers, D=768; 114,633 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "xlnet_xlnet_base_cased_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 32000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "XLNet (xlnet/xlnet-base-cased) implements Two-Stream Segment-Recurrent Permutation LM (XLNet) via XLNetLMHeadModel (12 layers, D=768; 114,633 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "XLNet Live Walkthrough",
          "narration": "Traces XLNet across Two-Stream Segment-Recurrent Permutation LM (XLNet) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "xlnet_xlnet_base_cased_a.spotlight",
          "title": "XLNet: Token Embedding + Cached Segment Memory",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_tilde = Concat(StopGrad(Mem_{t-1}), E[x_t])",
          "narration": "Embeds current segment tokens and concatenates stopped-gradient hidden states cached from prior segments (Transformer-XL recurrence). Configured on XLNet (D=768).",
          "insightCallout": "Transforms activations along SEG CACHE MEM inside Two-Stream Segment-Recurrent Permutation LM (XLNet).",
          "contrastTag": "XLNet",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "yandex/AliceAI-Foundation-80B-A3B-Base"
    ],
    "displayName": "AliceAI-Foundation 80B-A3B-Base",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "AliceAI-Foundation 80B-A3B-Base (yandex/AliceAI-Foundation-80B-A3B-Base) implements Sparse Mixture-of-Experts LLM via AliceAIForCausalLM (48 layers, D=2048; 2,078 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "yandex_aliceai_foundation_80b_a3b_base_arch",
      "hidden": 2048,
      "layers": 48,
      "heads": 16,
      "kvHeads": 2,
      "vocab": 129024,
      "contextLength": 262144,
      "experts": 512,
      "activeExperts": 10
    }
  },
  {
    "repoIds": [
      "zai-org/GLM-4.5-Air"
    ],
    "displayName": "P0 (Flagship)",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "P0 (Flagship) (zai-org/GLM-4.5-Air) implements Sparse Mixture-of-Experts LLM via Glm4MoeForCausalLM (46 layers, D=4096; 254,695 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "zai_org_glm_4_5_air_arch",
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
      "zai-org/GLM-4.5"
    ],
    "displayName": "GLM-4.5 355B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "GLM-4.5 355B (zai-org/GLM-4.5) implements Sparse Mixture-of-Experts LLM via Glm4MoeForCausalLM (92 layers, D=5120; 196,391 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "zai_org_glm_4_5_arch",
      "hidden": 5120,
      "layers": 92,
      "heads": 96,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 151552,
      "contextLength": 131072,
      "experts": 160,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "zai-org/GLM-4.6"
    ],
    "displayName": "GLM-4.6",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "GLM-4.6 (zai-org/GLM-4.6) implements Sparse Mixture-of-Experts LLM via Glm4MoeForCausalLM (92 layers, D=5120; 14,410 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "zai_org_glm_4_6_arch",
      "hidden": 5120,
      "layers": 92,
      "heads": 96,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 151552,
      "contextLength": 202752,
      "experts": 160,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "zai-org/GLM-4.7"
    ],
    "displayName": "GLM-4.7 355B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "GLM-4.7 355B (zai-org/GLM-4.7) implements Sparse Mixture-of-Experts LLM via Glm4MoeForCausalLM (92 layers, D=5120; 39,516 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "zai_org_glm_4_7_arch",
      "hidden": 5120,
      "layers": 92,
      "heads": 96,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 151552,
      "contextLength": 202752,
      "experts": 160,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "zai-org/GLM-5.1"
    ],
    "displayName": "P0 (Flagship)",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "P0 (Flagship) (zai-org/GLM-5.1) implements Multi-Head Latent Attention (MLA) MoE LLM via GlmMoeDsaForCausalLM (78 layers, D=6144; 72,989 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "zai_org_glm_5_1_arch",
      "hidden": 6144,
      "layers": 78,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 12288,
      "vocab": 154880,
      "contextLength": 202752,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "zai-org/GLM-5.2"
    ],
    "displayName": "P0 (Flagship)",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "P0 (Flagship) (zai-org/GLM-5.2) implements Multi-Head Latent Attention (MLA) MoE LLM via GlmMoeDsaForCausalLM (78 layers, D=6144; 1,251,057 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "zai_org_glm_5_2_arch",
      "hidden": 6144,
      "layers": 78,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 12288,
      "vocab": 154880,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "zai-org/GLM-5.3"
    ],
    "displayName": "GLM-5.3",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "GLM-5.3 (zai-org/GLM-5.3) implements Multi-Head Latent Attention (MLA) MoE LLM via GlmMoeDsaForCausalLM (78 layers, D=6144; 581,740 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "zai_org_glm_5_3_arch",
      "hidden": 6144,
      "layers": 78,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 12288,
      "vocab": 154880,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "zai-org/GLM-5"
    ],
    "displayName": "GLM-5 744B",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "GLM-5 744B (zai-org/GLM-5) implements Multi-Head Latent Attention (MLA) MoE LLM via GlmMoeDsaForCausalLM (78 layers, D=6144; 115,682 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "zai_org_glm_5_arch",
      "hidden": 6144,
      "layers": 78,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 12288,
      "vocab": 154880,
      "contextLength": 202752,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "zai-org/GLM-Z1-32B-0414"
    ],
    "displayName": "GLM-Z1-32B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "GLM-Z1-32B (zai-org/GLM-Z1-32B-0414) implements Causal Dense LLM Decoder via Glm4ForCausalLM (61 layers, D=6144; 5,747 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "zai_org_glm_z1_32b_0414_arch",
      "hidden": 6144,
      "layers": 61,
      "heads": 48,
      "kvHeads": 2,
      "intermediate": 23040,
      "vocab": 151552,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "zai-org/chatglm-6b"
    ],
    "displayName": "ChatGLM-6B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "ChatGLM-6B (zai-org/chatglm-6b) implements Causal Parallel-Block LLM via ChatGLMModel (28 layers, D=4096; 1,420 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "zai_org_chatglm_6b_arch",
      "hidden": 4096,
      "layers": 28,
      "heads": 32,
      "vocab": 130528
    }
  },
  {
    "repoIds": [
      "zai-org/chatglm3-6b"
    ],
    "displayName": "ChatGLM3-6B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "ChatGLM3-6B (zai-org/chatglm3-6b) implements Causal Parallel-Block LLM via ChatGLMModel (28 layers, D=4096; 38,183 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "zai_org_chatglm3_6b_arch",
      "hidden": 4096,
      "layers": 28,
      "heads": 32,
      "vocab": 65024
    }
  },
  {
    "repoIds": [
      "zai-org/glm-4-9b-chat"
    ],
    "displayName": "GLM-4-9B-Chat",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "GLM-4-9B-Chat (zai-org/glm-4-9b-chat) implements Causal Parallel-Block LLM via ChatGLMModel (40 layers, D=4096; 34,602 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "zai_org_glm_4_9b_chat_arch",
      "hidden": 4096,
      "layers": 40,
      "heads": 32,
      "vocab": 151552
    }
  },
  {
    "repoIds": [
      "zai-org/glm-4v-9b"
    ],
    "displayName": "GLM-4V 9B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "GLM-4V 9B (zai-org/glm-4v-9b) implements Causal Parallel-Block LLM via ChatGLMModel (63 layers, D=4096; 11,664 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "zai_org_glm_4v_9b_arch",
      "hidden": 4096,
      "layers": 63,
      "heads": 32,
      "intermediate": 15360,
      "vocab": 151552,
      "resolution": "1120x1120"
    }
  },
  {
    "repoIds": [
      "zeroentropy/zerank-2"
    ],
    "displayName": "ZeroEntropy zerank-2-reranker",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "ZeroEntropy zerank-2-reranker (zeroentropy/zerank-2) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=2560; 5,263 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "zeroentropy_zerank_2_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 9728,
      "vocab": 151936,
      "contextLength": 40960
    }
  }
])
