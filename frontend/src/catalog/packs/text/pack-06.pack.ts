import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "Qwen/Qwen3.8-Flash-Next"
    ],
    "displayName": "Qwen3.8-Flash-Next 125B-A6B",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "Qwen3.8-Flash-Next 125B-A6B (Qwen/Qwen3.8-Flash-Next) implements Hybrid Linear Attention + Causal GQA via Qwen4ExpForConditionalGeneration (48 layers, D=2560; 410,732 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen3_8_flash_next_arch",
      "hidden": 2560,
      "layers": 48,
      "heads": 24,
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
      "Qwen/Qwen3Guard-Gen-8B"
    ],
    "displayName": "Qwen3Guard-Gen-8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3Guard-Gen-8B (Qwen/Qwen3Guard-Gen-8B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=4096; 21,056 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen3guard_gen_8b_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 151936,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "RWKV/v6-Finch-7B-HF"
    ],
    "displayName": "RWKV-6 Finch 7B",
    "extendsSubFamily": "text.linear_rnn_xlstm",
    "curatedSummary": "RWKV-6 Finch 7B (RWKV/v6-Finch-7B-HF) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via Rwkv6ForCausalLM (32 layers, D=4096; 498 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "rwkv_v6_finch_7b_hf_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 64,
      "vocab": 65536
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 64 heads",
        "tooltip": "RWKV-6 Finch 7B (RWKV/v6-Finch-7B-HF) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via Rwkv6ForCausalLM (32 layers, D=4096; 498 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "RWKV-6 Finch 7B Live Walkthrough",
          "narration": "Traces RWKV-6 Finch 7B across Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "rwkv_v6_finch_7b_hf_arch.spotlight",
          "title": "RWKV-6 Finch 7B: Token Embedding + Token-Shift Mix",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_mix = mu * x_t + (1 - mu) * x_{t-1}",
          "narration": "Embeds tokens and blends adjacent timestep vectors (RWKV token shift or causal Conv1D stem) prior to linear recurrence. Configured on RWKV-6 Finch 7B (D=4096).",
          "insightCallout": "Transforms activations along TOKEN SHIFT inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma).",
          "contrastTag": "RWKV-6 Finch 7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "RecursiveSI/flint"
    ],
    "displayName": "Recursive Flint 40B-A2.5B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Recursive Flint 40B-A2.5B (RecursiveSI/flint) implements Sparse Mixture-of-Experts LLM via FlintForCausalLM (49 layers, D=2048; 29,049 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "recursivesi_flint_arch",
      "hidden": 2048,
      "layers": 49,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 6144,
      "vocab": 150144,
      "contextLength": 262144,
      "experts": 256,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "RekaAI/reka-flash-3"
    ],
    "displayName": "Reka Flash",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Reka Flash (RekaAI/reka-flash-3) implements Causal Dense LLM Decoder via LlamaForCausalLM (44 layers, D=6144; 1,560 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "rekaai_reka_flash_3_arch",
      "hidden": 6144,
      "layers": 44,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 19648,
      "vocab": 100352,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Rostlab/prot_t5_xl_uniref50"
    ],
    "displayName": "prot_t5_xl_uniref50",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "prot_t5_xl_uniref50 (Rostlab/prot_t5_xl_uniref50) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=1024; 105,933 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "rostlab_prot_t5_xl_uniref50_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 32,
      "vocab": 128,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "Salesforce/Llama-xLAM-2-8b-fc-r"
    ],
    "displayName": "Llama-xLAM-2-8b-fc-r",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-xLAM-2-8b-fc-r (Salesforce/Llama-xLAM-2-8b-fc-r) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 172,736 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "salesforce_llama_xlam_2_8b_fc_r_arch",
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
      "Salesforce/codegen-16B-multi"
    ],
    "displayName": "CodeGen 16B Multi",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "CodeGen 16B Multi (Salesforce/codegen-16B-multi) implements Causal Parallel-Block LLM via CodeGenForCausalLM (34 layers, D=6144; 582 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "salesforce_codegen_16b_multi_arch",
      "hidden": 6144,
      "layers": 34,
      "heads": 24,
      "vocab": 51200,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "Salesforce/codegen25-7b-multi"
    ],
    "displayName": "CodeGen 2.5 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "CodeGen 2.5 7B (Salesforce/codegen25-7b-multi) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 828 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "salesforce_codegen25_7b_multi_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 51200,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "Salesforce/codet5-base"
    ],
    "displayName": "codet5-base",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "codet5-base (Salesforce/codet5-base) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=768; 76,265 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "salesforce_codet5_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 32100,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "Salesforce/codet5p-220m"
    ],
    "displayName": "codet5p-220m",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "codet5p-220m (Salesforce/codet5p-220m) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=768; 11,836 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "salesforce_codet5p_220m_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 32100,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "Salesforce/xLAM-7b-r"
    ],
    "displayName": "xLAM-7b-r",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "xLAM-7b-r (Salesforce/xLAM-7b-r) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 288 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "salesforce_xlam_7b_r_arch",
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
      "SamLowe/roberta-base-go_emotions"
    ],
    "displayName": "roberta-base-go_emotions",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "roberta-base-go_emotions (SamLowe/roberta-base-go_emotions) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForSequenceClassification (12 layers, D=768; 167,796 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "samlowe_roberta_base_go_emotions_arch",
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
      "Shitao/OmniGen-v1"
    ],
    "displayName": "OmniGen",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OmniGen (Shitao/OmniGen-v1) implements Causal Dense LLM Decoder via Phi3ForCausalLM (32 layers, D=3072; 8,728 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "shitao_omnigen_v1_arch",
      "hidden": 3072,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 8192,
      "vocab": 32064,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "Skywork/Skywork-OR1-32B"
    ],
    "displayName": "Skywork-OR1-32B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Skywork-OR1-32B (Skywork/Skywork-OR1-32B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (64 layers, D=5120; 195 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "skywork_skywork_or1_32b_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 40,
      "kvHeads": 8,
      "intermediate": 27648,
      "vocab": 152064,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "Snowflake/snowflake-arctic-embed-l-v2.0"
    ],
    "displayName": "Snowflake Arctic Embed L v2.0",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "Snowflake Arctic Embed L v2.0 (Snowflake/snowflake-arctic-embed-l-v2.0) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaModel (24 layers, D=1024; 7,241,111 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "snowflake_snowflake_arctic_embed_l_v2_0_arch",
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
      "Snowflake/snowflake-arctic-embed-l"
    ],
    "displayName": "Snowflake Arctic Embed L",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "Snowflake Arctic Embed L (Snowflake/snowflake-arctic-embed-l) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (24 layers, D=1024; 179,080 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "snowflake_snowflake_arctic_embed_l_arch",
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
      "Snowflake/snowflake-arctic-embed-m"
    ],
    "displayName": "snowflake-arctic-embed-m",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "snowflake-arctic-embed-m (Snowflake/snowflake-arctic-embed-m) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 376,524 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "snowflake_snowflake_arctic_embed_m_arch",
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
      "Snowflake/snowflake-arctic-instruct"
    ],
    "displayName": "Snowflake Arctic",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Snowflake Arctic (Snowflake/snowflake-arctic-instruct) implements Sparse Mixture-of-Experts LLM via ArcticForCausalLM (35 layers, D=7168; 2,584 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "snowflake_snowflake_arctic_instruct_arch",
      "hidden": 7168,
      "layers": 35,
      "heads": 56,
      "kvHeads": 8,
      "intermediate": 4864,
      "vocab": 32000,
      "contextLength": 4096,
      "experts": 128,
      "activeExperts": 2
    }
  },
  {
    "repoIds": [
      "Soofi-Project/Soofi-S-Base"
    ],
    "displayName": "Soofi S 30B-A3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Soofi S 30B-A3B (Soofi-Project/Soofi-S-Base) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 8 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "soofi_project_soofi_s_base_arch"
    }
  },
  {
    "repoIds": [
      "SpanBERT/spanbert-base-cased"
    ],
    "displayName": "SpanBERT",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "SpanBERT (SpanBERT/spanbert-base-cased) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 5,926 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "spanbert_spanbert_base_cased_arch",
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
      "THUDM/glm-4-9b-chat"
    ],
    "displayName": "GLM-4 9B Chat",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "GLM-4 9B Chat (THUDM/glm-4-9b-chat) implements Causal Parallel-Block LLM via ChatGLMModel (40 layers, D=4096; 34,602 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "thudm_glm_4_9b_chat_arch",
      "hidden": 4096,
      "layers": 40,
      "heads": 32,
      "vocab": 151552
    }
  },
  {
    "repoIds": [
      "Team-ACE/ToolACE-2-8B"
    ],
    "displayName": "ToolACE-2-8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "ToolACE-2-8B (Team-ACE/ToolACE-2-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 371 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "team_ace_toolace_2_8b_arch",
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
      "TheBloke/Llama-2-7B-Chat-GGUF"
    ],
    "displayName": "Llama-2-7B-Chat-GGUF",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-2-7B-Chat-GGUF (TheBloke/Llama-2-7B-Chat-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 46,266 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "thebloke_llama_2_7b_chat_gguf_arch"
    }
  },
  {
    "repoIds": [
      "TheBloke/Llama-2-7B-Chat-GPTQ"
    ],
    "displayName": "Llama-2-7B-Chat-GPTQ",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-2-7B-Chat-GPTQ (TheBloke/Llama-2-7B-Chat-GPTQ) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 4,518 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "thebloke_llama_2_7b_chat_gptq_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "intermediate": 11008,
      "vocab": 32000,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "TheBloke/Mistral-7B-Instruct-v0.2-GGUF"
    ],
    "displayName": "Mistral-7B-Instruct-v0.2-GGUF",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Mistral-7B-Instruct-v0.2-GGUF (TheBloke/Mistral-7B-Instruct-v0.2-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 75,225 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "thebloke_mistral_7b_instruct_v0_2_gguf_arch"
    }
  },
  {
    "repoIds": [
      "TinyLlama/TinyLlama-1.1B-Chat-v1.0"
    ],
    "displayName": "TinyLlama 1.1B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "TinyLlama 1.1B (TinyLlama/TinyLlama-1.1B-Chat-v1.0) implements Causal Dense LLM Decoder via LlamaForCausalLM (22 layers, D=2048; 896,468 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "tinyllama_tinyllama_1_1b_chat_v1_0_arch",
      "hidden": 2048,
      "layers": 22,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 5632,
      "vocab": 32000,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "Unbabel/TowerInstruct-7B-v0.2"
    ],
    "displayName": "TowerInstruct-7B-v0.2",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "TowerInstruct-7B-v0.2 (Unbabel/TowerInstruct-7B-v0.2) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 1,297 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "unbabel_towerinstruct_7b_v0_2_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 32007,
      "contextLength": 4096
    }
  }
])
