import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "ibm-granite/granite-20b-code-instruct"
    ],
    "displayName": "IBM Granite Code 20B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "IBM Granite Code 20B (ibm-granite/granite-20b-code-instruct) implements Causal Dense LLM Decoder via GPTBigCodeForCausalLM (52 layers, D=6144; 1,488 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ibm_granite_granite_20b_code_instruct_arch",
      "hidden": 6144,
      "layers": 52,
      "heads": 48,
      "intermediate": 24576,
      "vocab": 49152,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "ibm-granite/granite-3.0-8b-instruct"
    ],
    "displayName": "granite-3.0-8b-instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "granite-3.0-8b-instruct (ibm-granite/granite-3.0-8b-instruct) implements Causal Dense LLM Decoder via GraniteForCausalLM (40 layers, D=4096; 11,443 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ibm_granite_granite_3_0_8b_instruct_arch",
      "hidden": 4096,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12800,
      "vocab": 49155,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "ibm-granite/granite-3.1-8b-instruct"
    ],
    "displayName": "IBM Granite 3.1 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "IBM Granite 3.1 8B (ibm-granite/granite-3.1-8b-instruct) implements Causal Dense LLM Decoder via GraniteForCausalLM (40 layers, D=4096; 37,534 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ibm_granite_granite_3_1_8b_instruct_arch",
      "hidden": 4096,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12800,
      "vocab": 49155,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "ibm-granite/granite-3.3-8b-instruct"
    ],
    "displayName": "IBM Granite 3.3 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "IBM Granite 3.3 8B (ibm-granite/granite-3.3-8b-instruct) implements Causal Dense LLM Decoder via GraniteForCausalLM (40 layers, D=4096; 38,788 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ibm_granite_granite_3_3_8b_instruct_arch",
      "hidden": 4096,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12800,
      "vocab": 49159,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "ibm-granite/granite-8b-code-instruct"
    ],
    "displayName": "Granite 8B Code Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Granite 8B Code Instruct (ibm-granite/granite-8b-code-instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (36 layers, D=4096; 1,289 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ibm_granite_granite_8b_code_instruct_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 49152,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "ibm-granite/granite-guardian-3.3-8b"
    ],
    "displayName": "granite-guardian-3.3-8b",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "granite-guardian-3.3-8b (ibm-granite/granite-guardian-3.3-8b) implements Causal Dense LLM Decoder via GraniteForCausalLM (40 layers, D=4096; 5,582 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ibm_granite_granite_guardian_3_3_8b_arch",
      "hidden": 4096,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12800,
      "vocab": 49159,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "inclusionAI/Ling-2.5-1T"
    ],
    "displayName": "Ling 2.5 1T",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Ling 2.5 1T (inclusionAI/Ling-2.5-1T) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via BailingMoeV2_5ForCausalLM (80 layers, D=8192; 492 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "inclusionai_ling_2_5_1t_arch",
      "hidden": 8192,
      "layers": 80,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 18432,
      "vocab": 157184,
      "contextLength": 131072,
      "experts": 256,
      "activeExperts": 8
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "80 layers / 64 heads (64 KV)",
        "tooltip": "Ling 2.5 1T (inclusionAI/Ling-2.5-1T) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via BailingMoeV2_5ForCausalLM (80 layers, D=8192; 492 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Ling 2.5 1T Live Walkthrough",
          "narration": "Traces Ling 2.5 1T across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (80 layers, D=8192)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "inclusionai_ling_2_5_1t_.spotlight",
          "title": "Ling 2.5 1T: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Ling 2.5 1T (D=8192).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Ling 2.5 1T",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "inclusionAI/Ling-2.6-1T"
    ],
    "displayName": "Ling 2.6 1T",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Ling 2.6 1T (inclusionAI/Ling-2.6-1T) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via BailingMoeV2_5ForCausalLM (80 layers, D=8192; 2,730 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "inclusionai_ling_2_6_1t_arch",
      "hidden": 8192,
      "layers": 80,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 18432,
      "vocab": 157184,
      "contextLength": 262144,
      "experts": 256,
      "activeExperts": 8
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "80 layers / 64 heads (64 KV)",
        "tooltip": "Ling 2.6 1T (inclusionAI/Ling-2.6-1T) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via BailingMoeV2_5ForCausalLM (80 layers, D=8192; 2,730 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Ling 2.6 1T Live Walkthrough",
          "narration": "Traces Ling 2.6 1T across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (80 layers, D=8192)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "inclusionai_ling_2_6_1t_.spotlight",
          "title": "Ling 2.6 1T: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Ling 2.6 1T (D=8192).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Ling 2.6 1T",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "infly/OpenCoder-8B-Instruct"
    ],
    "displayName": "OpenCoder 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OpenCoder 8B (infly/OpenCoder-8B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 873 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "infly_opencoder_8b_instruct_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 96640,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "internlm/internlm2_5-7b-chat"
    ],
    "displayName": "InternLM 2.5 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "InternLM 2.5 7B (internlm/internlm2_5-7b-chat) implements Causal Dense LLM Decoder via InternLM2ForCausalLM (32 layers, D=4096; 19,504 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "internlm_internlm2_5_7b_chat_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 92544,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "internlm/internlm3-8b-instruct"
    ],
    "displayName": "InternLM 3 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "InternLM 3 8B (internlm/internlm3-8b-instruct) implements Causal Dense LLM Decoder via InternLM3ForCausalLM (48 layers, D=4096; 42,386 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "internlm_internlm3_8b_instruct_arch",
      "hidden": 4096,
      "layers": 48,
      "heads": 32,
      "kvHeads": 2,
      "intermediate": 10240,
      "vocab": 128512,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "intfloat/e5-base-v2"
    ],
    "displayName": "E5 Base v2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "E5 Base v2 (intfloat/e5-base-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 970,737 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "intfloat_e5_base_v2_arch",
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
      "intfloat/e5-large-v2"
    ],
    "displayName": "E5 Large v2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "E5 Large v2 (intfloat/e5-large-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (24 layers, D=1024; 715,298 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "intfloat_e5_large_v2_arch",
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
      "intfloat/e5-small-v2"
    ],
    "displayName": "E5 Small v2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "E5 Small v2 (intfloat/e5-small-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=384; 1,631,412 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "intfloat_e5_small_v2_arch",
      "hidden": 384,
      "layers": 12,
      "heads": 12,
      "intermediate": 1536,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "intfloat/multilingual-e5-base"
    ],
    "displayName": "multilingual-e5-base",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "multilingual-e5-base (intfloat/multilingual-e5-base) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaModel (12 layers, D=768; 5,064,213 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "intfloat_multilingual_e5_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 250002,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "intfloat/multilingual-e5-large"
    ],
    "displayName": "Multilingual E5 Large",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "Multilingual E5 Large (intfloat/multilingual-e5-large) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaModel (24 layers, D=1024; 8,074,553 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "intfloat_multilingual_e5_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 250002,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "ise-uiuc/Magicoder-S-DS-6.7B"
    ],
    "displayName": "Magicoder S-DS-6.7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Magicoder S-DS-6.7B (ise-uiuc/Magicoder-S-DS-6.7B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 1,088 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ise_uiuc_magicoder_s_ds_6_7b_arch",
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
      "j-hartmann/emotion-english-distilroberta-base"
    ],
    "displayName": "emotion-english-distilroberta-base",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "emotion-english-distilroberta-base (j-hartmann/emotion-english-distilroberta-base) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForSequenceClassification (6 layers, D=768; 350,034 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "j_hartmann_emotion_english_distilroberta_base_arch",
      "hidden": 768,
      "layers": 6,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50265,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "jinaai/jina-embeddings-v2-base-en"
    ],
    "displayName": "jina-embeddings-v2-base-en",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "jina-embeddings-v2-base-en (jinaai/jina-embeddings-v2-base-en) implements Bidirectional Encoder (Post-LN / Classic) via JinaBertForMaskedLM (12 layers, D=768; 318,797 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "jinaai_jina_embeddings_v2_base_en_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30528,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "jinaai/jina-embeddings-v3"
    ],
    "displayName": "Jina Embeddings v3",
    "extendsSubFamily": "text.encoder_only_rope",
    "curatedSummary": "Jina Embeddings v3 (jinaai/jina-embeddings-v3) implements Bidirectional RoPE Encoder via XLMRobertaModel (24 layers, D=1024; 936,705 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "jinaai_jina_embeddings_v3_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 250002,
      "contextLength": 8194
    }
  },
  {
    "repoIds": [
      "jinaai/jina-reranker-v2-base-multilingual"
    ],
    "displayName": "Jina Reranker v2 Base Multilingual",
    "extendsSubFamily": "text.encoder_only_rope",
    "curatedSummary": "Jina Reranker v2 Base Multilingual (jinaai/jina-reranker-v2-base-multilingual) implements Bidirectional RoPE Encoder via XLMRobertaForSequenceClassification (12 layers, D=768; 708,322 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "jinaai_jina_reranker_v2_base_multilingual_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 250002,
      "contextLength": 1026
    }
  },
  {
    "repoIds": [
      "kaiyuy/leandojo-lean4-tacgen-byt5-small"
    ],
    "displayName": "LeanDojo ReProver",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "LeanDojo ReProver (kaiyuy/leandojo-lean4-tacgen-byt5-small) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=1472; 412 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "kaiyuy_leandojo_lean4_tacgen_byt5_small_arch",
      "hidden": 1472,
      "layers": 12,
      "heads": 6,
      "vocab": 384
    }
  },
  {
    "repoIds": [
      "krutrim-ai-labs/Krutrim-2-instruct"
    ],
    "displayName": "Krutrim 2",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Krutrim 2 (krutrim-ai-labs/Krutrim-2-instruct) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 337 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "krutrim_ai_labs_krutrim_2_instruct_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 131072,
      "contextLength": 1024000
    }
  },
  {
    "repoIds": [
      "lmstudio-community/Qwen3-4B-GGUF"
    ],
    "displayName": "Qwen3-4B-GGUF",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-4B-GGUF (lmstudio-community/Qwen3-4B-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 14,064 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "lmstudio_community_qwen3_4b_gguf_arch"
    }
  },
  {
    "repoIds": [
      "lmsys/vicuna-13b-v1.5"
    ],
    "displayName": "Vicuna 13B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Vicuna 13B (lmsys/vicuna-13b-v1.5) implements Causal Dense LLM Decoder via LlamaForCausalLM (40 layers, D=5120; 6,430 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "lmsys_vicuna_13b_v1_5_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "kvHeads": 40,
      "intermediate": 13824,
      "vocab": 32000,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "lmsys/vicuna-7b-v1.5"
    ],
    "displayName": "vicuna-7b-v1.5",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "vicuna-7b-v1.5 (lmsys/vicuna-7b-v1.5) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 53,264 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "lmsys_vicuna_7b_v1_5_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 32000,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "m-a-p/YuE-s1-7B-anneal-en-cot"
    ],
    "displayName": "YuE 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "YuE 7B (m-a-p/YuE-s1-7B-anneal-en-cot) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 2,555 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "m_a_p_yue_s1_7b_anneal_en_cot_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 11008,
      "vocab": 83968,
      "contextLength": 16384
    }
  },
  {
    "repoIds": [
      "m42-health/Llama3-Med42-8B"
    ],
    "displayName": "Med42 Llama3 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Med42 Llama3 8B (m42-health/Llama3-Med42-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 2,152 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "m42_health_llama3_med42_8b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 128256,
      "contextLength": 8192
    }
  }
])
