import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-R1",
      "deepseek-ai/DeepSeek-V3"
    ],
    "displayName": "DeepSeek-V3",
    "extendsSubFamily": "deepseek_v3_mla_moe",
    "releaseYear": 2024,
    "paperUrl": "https://arxiv.org/abs/2412.19437",
    "curatedSummary": "671B-total / 37B-active FP8 MoE architecture pairing Multi-Head Latent Attention (MLA), 3 dense warmup layers + 58 fine-grained MoE layers (256 routed + 1 shared), and Multi-Token Prediction (MTP).",
    "verifiedSpecs": {
      "layers": 61,
      "routed_experts": 256,
      "shared_experts": 1,
      "top_k": 8,
      "kv_lora_rank": 512,
      "hidden": 7168,
      "heads": 128,
      "kvHeads": 128,
      "intermediate": 18432,
      "vocab": 129280,
      "contextLength": 163840,
      "experts": 256,
      "activeExperts": 8,
      "priority": "P1",
      "archKey": "deepseek_ai_deepseek_r1_arch"
    },
    "graphPatches": [
      {
        "op": "overrideVariantLabels",
        "labels": {
          "0": "Dense MLA Warmup (Layers 0-2)",
          "1": "MLA + 256-Expert MoE Backbone (Layers 3-60)"
        }
      },
      {
        "op": "annotateNode",
        "targetNodeId": "v0.attention",
        "badge": "MLA Low-Rank KV Cache",
        "tooltip": "Compresses K/V into a 512-dim joint latent c_KV plus 64-dim decoupled RoPE key."
      },
      {
        "op": "annotateNode",
        "targetNodeId": "v1.ffn",
        "badge": "Aux-Loss-Free Top-8/256 MoE",
        "tooltip": "Balances expert utilization via dynamic router bias terms (e_score_correction_bias) instead of auxiliary perplexity-hurting loss."
      },
      {
        "op": "attachTrait",
        "targetNodeId": "head",
        "placement": "branch",
        "traitId": "head.mtp",
        "badge": "Multi-Token Prediction"
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DeepSeek-V3: 671B Parameters, ~37B Active per Token",
          "narration": "DeepSeek-V3 compresses KV cache by >93% using Multi-Head Latent Attention (MLA), starts with 3 dense warmup layers, and scales capacity through 58 fine-grained MoE layers in native FP8.",
          "contrastTag": "37B Active / 671B Total"
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "deepseek.aux_free_balancing",
          "title": "Aux-Loss-Free Routing & Multi-Token Prediction",
          "preset": 3,
          "focusNodeIds": [
            "v1.ffn",
            "head"
          ],
          "narration": "Per-expert routing bias terms (e_score_correction_bias) prevent expert collapse without adding auxiliary loss gradients, while the Multi-Token Prediction branch densifies training supervision and enables speculative decoding.",
          "contrastTag": "MLA + MTP + FP8",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V2-Lite"
    ],
    "displayName": "DeepSeek-V2-Lite",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek-V2-Lite (deepseek-ai/DeepSeek-V2-Lite) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV2ForCausalLM (27 layers, D=2048; 105,097 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "deepseek_ai_deepseek_v2_lite_arch",
      "hidden": 2048,
      "layers": 27,
      "heads": 16,
      "kvHeads": 16,
      "intermediate": 10944,
      "vocab": 102400,
      "contextLength": 163840,
      "experts": 64,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V2.5"
    ],
    "displayName": "DeepSeek-V2.5",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek-V2.5 (deepseek-ai/DeepSeek-V2.5) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV2ForCausalLM (60 layers, D=5120; 2,350 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "deepseek_ai_deepseek_v2_5_arch",
      "hidden": 5120,
      "layers": 60,
      "heads": 128,
      "kvHeads": 128,
      "intermediate": 12288,
      "vocab": 102400,
      "contextLength": 163840,
      "experts": 160,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V2"
    ],
    "displayName": "DeepSeek-V2",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek-V2 (deepseek-ai/DeepSeek-V2) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV2ForCausalLM (60 layers, D=5120; 4,726 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "deepseek_ai_deepseek_v2_arch",
      "hidden": 5120,
      "layers": 60,
      "heads": 128,
      "kvHeads": 128,
      "intermediate": 12288,
      "vocab": 102400,
      "contextLength": 163840,
      "experts": 160,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V3-0324"
    ],
    "displayName": "DeepSeek-V3-0324",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek-V3-0324 (deepseek-ai/DeepSeek-V3-0324) implements Sparse Mixture-of-Experts LLM via DeepseekV3ForCausalLM (61 layers, D=7168; 115,412 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "deepseek_ai_deepseek_v3_0324_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 128,
      "kvHeads": 128,
      "intermediate": 18432,
      "vocab": 129280,
      "contextLength": 163840,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V3.1"
    ],
    "displayName": "DeepSeek-V3.1",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek-V3.1 (deepseek-ai/DeepSeek-V3.1) implements Sparse Mixture-of-Experts LLM via DeepseekV3ForCausalLM (61 layers, D=7168; 461,178 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "deepseek_ai_deepseek_v3_1_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 128,
      "kvHeads": 128,
      "intermediate": 18432,
      "vocab": 129280,
      "contextLength": 163840,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V3.2-Exp"
    ],
    "displayName": "DeepSeek-V3.2-Exp",
    "extendsSubFamily": "text.sparse_indexer_llm",
    "curatedSummary": "DeepSeek-V3.2-Exp (deepseek-ai/DeepSeek-V3.2-Exp) implements Sparse Indexer & Hyper-Connection LLM via DeepseekV32ForCausalLM (61 layers, D=7168; 76,350 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "deepseek_ai_deepseek_v3_2_exp_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 128,
      "kvHeads": 128,
      "intermediate": 18432,
      "vocab": 129280,
      "contextLength": 163840,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V3.2"
    ],
    "displayName": "DeepSeek V3.2",
    "extendsSubFamily": "text.sparse_indexer_llm",
    "curatedSummary": "DeepSeek V3.2 (deepseek-ai/DeepSeek-V3.2) implements Sparse Indexer & Hyper-Connection LLM via DeepseekV32ForCausalLM (61 layers, D=7168; 15,001,246 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "deepseek_ai_deepseek_v3_2_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 128,
      "kvHeads": 128,
      "intermediate": 18432,
      "vocab": 129280,
      "contextLength": 163840,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V3",
      "deepseek-ai/DeepSeek-R1"
    ],
    "displayName": "DeepSeek-V3",
    "extendsSubFamily": "deepseek_v3_mla_moe",
    "releaseYear": 2024,
    "paperUrl": "https://arxiv.org/abs/2412.19437",
    "curatedSummary": "671B-total / 37B-active FP8 MoE architecture pairing Multi-Head Latent Attention (MLA), 3 dense warmup layers + 58 fine-grained MoE layers (256 routed + 1 shared), and Multi-Token Prediction (MTP).",
    "verifiedSpecs": {
      "layers": 61,
      "routed_experts": 256,
      "shared_experts": 1,
      "top_k": 8,
      "kv_lora_rank": 512,
      "hidden": 7168,
      "heads": 128,
      "kvHeads": 128,
      "intermediate": 18432,
      "vocab": 129280,
      "contextLength": 163840,
      "experts": 256,
      "activeExperts": 8,
      "priority": "P1",
      "archKey": "deepseek_ai_deepseek_v3_arch"
    },
    "graphPatches": [
      {
        "op": "overrideVariantLabels",
        "labels": {
          "0": "Dense MLA Warmup (Layers 0-2)",
          "1": "MLA + 256-Expert MoE Backbone (Layers 3-60)"
        }
      },
      {
        "op": "annotateNode",
        "targetNodeId": "v0.attention",
        "badge": "MLA Low-Rank KV Cache",
        "tooltip": "Compresses K/V into a 512-dim joint latent c_KV plus 64-dim decoupled RoPE key."
      },
      {
        "op": "annotateNode",
        "targetNodeId": "v1.ffn",
        "badge": "Aux-Loss-Free Top-8/256 MoE",
        "tooltip": "Balances expert utilization via dynamic router bias terms (e_score_correction_bias) instead of auxiliary perplexity-hurting loss."
      },
      {
        "op": "attachTrait",
        "targetNodeId": "head",
        "placement": "branch",
        "traitId": "head.mtp",
        "badge": "Multi-Token Prediction"
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DeepSeek-V3: 671B Parameters, ~37B Active per Token",
          "narration": "DeepSeek-V3 compresses KV cache by >93% using Multi-Head Latent Attention (MLA), starts with 3 dense warmup layers, and scales capacity through 58 fine-grained MoE layers in native FP8.",
          "contrastTag": "37B Active / 671B Total"
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "deepseek.aux_free_balancing",
          "title": "Aux-Loss-Free Routing & Multi-Token Prediction",
          "preset": 3,
          "focusNodeIds": [
            "v1.ffn",
            "head"
          ],
          "narration": "Per-expert routing bias terms (e_score_correction_bias) prevent expert collapse without adding auxiliary loss gradients, while the Multi-Token Prediction branch densifies training supervision and enables speculative decoding.",
          "contrastTag": "MLA + MTP + FP8",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V4-Flash"
    ],
    "displayName": "DeepSeek V4-Flash",
    "extendsSubFamily": "text.sparse_indexer_llm",
    "curatedSummary": "DeepSeek V4-Flash (deepseek-ai/DeepSeek-V4-Flash) implements Sparse Indexer & Hyper-Connection LLM via DeepseekV4ForCausalLM (43 layers, D=4096; 603,126 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "deepseek_ai_deepseek_v4_flash_arch",
      "hidden": 4096,
      "layers": 43,
      "heads": 64,
      "kvHeads": 1,
      "vocab": 129280,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V4-Pro"
    ],
    "displayName": "DeepSeek V4-Pro",
    "extendsSubFamily": "text.sparse_indexer_llm",
    "curatedSummary": "DeepSeek V4-Pro (deepseek-ai/DeepSeek-V4-Pro) implements Sparse Indexer & Hyper-Connection LLM via DeepseekV4ForCausalLM (61 layers, D=7168; 178,150 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "deepseek_ai_deepseek_v4_pro_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 128,
      "kvHeads": 1,
      "vocab": 129280,
      "contextLength": 1048576,
      "experts": 384,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V4.1-Flash-1017"
    ],
    "displayName": "DeepSeek V4.1 Flash",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek V4.1 Flash (deepseek-ai/DeepSeek-V4.1-Flash-1017) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV41ForCausalLM (40 layers, D=5120; 508,849 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "deepseek_ai_deepseek_v4_1_flash_1017_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 64,
      "kvHeads": 1,
      "intermediate": 2816,
      "vocab": 129280,
      "contextLength": 1048576,
      "experts": 384,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-V4.1-Flash"
    ],
    "displayName": "DeepSeek V4.1-Flash",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek V4.1-Flash (deepseek-ai/DeepSeek-V4.1-Flash) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV41ForCausalLM (40 layers, D=5120; 480,395 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "deepseek_ai_deepseek_v4_1_flash_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 64,
      "kvHeads": 1,
      "intermediate": 2816,
      "vocab": 129280,
      "contextLength": 1048576,
      "experts": 384,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "deepseek-ai/deepseek-coder-33b-instruct"
    ],
    "displayName": "DeepSeek-Coder 33B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-Coder 33B (deepseek-ai/deepseek-coder-33b-instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (62 layers, D=7168; 2,635 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "deepseek_ai_deepseek_coder_33b_instruct_arch",
      "hidden": 7168,
      "layers": 62,
      "heads": 56,
      "kvHeads": 8,
      "intermediate": 19200,
      "vocab": 32256,
      "contextLength": 16384
    }
  },
  {
    "repoIds": [
      "deepseek-ai/deepseek-coder-6.7b-instruct"
    ],
    "displayName": "DeepSeek-Coder 6.7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-Coder 6.7B (deepseek-ai/deepseek-coder-6.7b-instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 49,769 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "deepseek_ai_deepseek_coder_6_7b_instruct_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 32256,
      "contextLength": 16384
    }
  },
  {
    "repoIds": [
      "deepseek-ai/deepseek-llm-67b-chat"
    ],
    "displayName": "DeepSeek-LLM-67B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-LLM-67B (deepseek-ai/deepseek-llm-67b-chat) implements Causal Dense LLM Decoder via LlamaForCausalLM (95 layers, D=8192; 1,704 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "deepseek_ai_deepseek_llm_67b_chat_arch",
      "hidden": 8192,
      "layers": 95,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 22016,
      "vocab": 102400,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "deepseek-ai/deepseek-llm-7b-base"
    ],
    "displayName": "DeepSeek-LLM-7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-LLM-7B (deepseek-ai/deepseek-llm-7b-base) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=4096; 29,873 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "deepseek_ai_deepseek_llm_7b_base_arch",
      "hidden": 4096,
      "layers": 30,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 102400,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "deepseek-ai/deepseek-math-7b-instruct"
    ],
    "displayName": "deepseek-math-7b-instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "deepseek-math-7b-instruct (deepseek-ai/deepseek-math-7b-instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=4096; 1,861 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "deepseek_ai_deepseek_math_7b_instruct_arch",
      "hidden": 4096,
      "layers": 30,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 102400,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "deepseek-ai/deepseek-math-7b-rl"
    ],
    "displayName": "DeepSeek-Math 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-Math 7B (deepseek-ai/deepseek-math-7b-rl) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=4096; 1,745 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "deepseek_ai_deepseek_math_7b_rl_arch",
      "hidden": 4096,
      "layers": 30,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 102400,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "deepset/roberta-base-squad2"
    ],
    "displayName": "roberta-base-squad2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "roberta-base-squad2 (deepset/roberta-base-squad2) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForQuestionAnswering (12 layers, D=768; 332,400 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "deepset_roberta_base_squad2_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50265,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "distilbert/distilbert-base-cased-distilled-squad"
    ],
    "displayName": "distilbert-base-cased-distilled-squad",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "distilbert-base-cased-distilled-squad (distilbert/distilbert-base-cased-distilled-squad) implements Bidirectional Encoder (Post-LN / Classic) via DistilBertForQuestionAnswering (3 architectural stages, D=768; 127,237 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "distilbert_distilbert_base_cased_distilled_squad_arch",
      "hidden": 768,
      "vocab": 28996,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "distilbert/distilbert-base-uncased-finetuned-sst-2-english"
    ],
    "displayName": "distilbert-base-uncased-finetuned-sst-2-english",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "distilbert-base-uncased-finetuned-sst-2-english (distilbert/distilbert-base-uncased-finetuned-sst-2-english) implements Bidirectional Encoder (Post-LN / Classic) via DistilBertForSequenceClassification (3 architectural stages, D=768; 3,203,876 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "distilbert_distilbert_base_uncased_finetuned_sst_2_english_arch",
      "hidden": 768,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "distilbert/distilbert-base-uncased"
    ],
    "displayName": "DistilBERT",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "DistilBERT (distilbert/distilbert-base-uncased) implements Bidirectional Encoder (Post-LN / Classic) via DistilBertForMaskedLM (3 architectural stages, D=768; 3,538,864 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "distilbert_distilbert_base_uncased_arch",
      "hidden": 768,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "dmis-lab/biobert-v1.1"
    ],
    "displayName": "BioBERT",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "BioBERT (dmis-lab/biobert-v1.1) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 11,370 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "dmis_lab_biobert_v1_1_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 28996,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "domyn/Domyn-Edge-Base"
    ],
    "displayName": "Domyn Edge 3.93B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Domyn Edge 3.93B (domyn/Domyn-Edge-Base) implements Causal Dense LLM Decoder via DomynEdgeForCausalLM (36 layers, D=2560; 2,201 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "domyn_domyn_edge_base_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 9728,
      "vocab": 115272,
      "contextLength": 262144
    }
  },
  {
    "repoIds": [
      "dslim/bert-base-NER"
    ],
    "displayName": "bert-base-NER",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "bert-base-NER (dslim/bert-base-NER) implements Bidirectional Encoder (Post-LN / Classic) via BertForTokenClassification (12 layers, D=768; 1,071,843 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "dslim_bert_base_ner_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 28996,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "dslim/bert-large-NER"
    ],
    "displayName": "bert-large-NER",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "bert-large-NER (dslim/bert-large-NER) implements Bidirectional Encoder (Post-LN / Classic) via BertForTokenClassification (24 layers, D=1024; 161,572 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "dslim_bert_large_ner_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 28996,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "dunzhang/stella_en_1.5B_v5"
    ],
    "displayName": "Stella EN 1.5B v5",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Stella EN 1.5B v5 (dunzhang/stella_en_1.5B_v5) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=1536; 8,299 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "dunzhang_stella_en_1_5b_v5_arch",
      "hidden": 1536,
      "layers": 28,
      "heads": 12,
      "kvHeads": 2,
      "intermediate": 8960,
      "vocab": 151646,
      "contextLength": 131072
    }
  }
])
