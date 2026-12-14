import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "01-ai/Yi-1.5-34B-Chat"
    ],
    "displayName": "Yi-1.5-34B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Yi-1.5-34B (01-ai/Yi-1.5-34B-Chat) implements Causal Dense LLM Decoder via LlamaForCausalLM (60 layers, D=7168; 17,547 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "01_ai_yi_1_5_34b_chat_arch",
      "hidden": 7168,
      "layers": 60,
      "heads": 56,
      "kvHeads": 8,
      "intermediate": 20480,
      "vocab": 64000,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "01-ai/Yi-1.5-9B-Chat"
    ],
    "displayName": "Yi-1.5-9B-Chat",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Yi-1.5-9B-Chat (01-ai/Yi-1.5-9B-Chat) implements Causal Dense LLM Decoder via LlamaForCausalLM (48 layers, D=4096; 16,981 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "01_ai_yi_1_5_9b_chat_arch",
      "hidden": 4096,
      "layers": 48,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 11008,
      "vocab": 64000,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "01-ai/Yi-34B-Chat"
    ],
    "displayName": "Yi-34B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Yi-34B (01-ai/Yi-34B-Chat) implements Causal Dense LLM Decoder via LlamaForCausalLM (60 layers, D=7168; 30,181 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "01_ai_yi_34b_chat_arch",
      "hidden": 7168,
      "layers": 60,
      "heads": 56,
      "kvHeads": 8,
      "intermediate": 20480,
      "vocab": 64000,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "01-ai/Yi-34B"
    ],
    "displayName": "Yi-34B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Yi-34B (01-ai/Yi-34B) implements Causal Dense LLM Decoder via LlamaForCausalLM (60 layers, D=7168; 16,538 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "01_ai_yi_34b_arch",
      "hidden": 7168,
      "layers": 60,
      "heads": 56,
      "kvHeads": 8,
      "intermediate": 20480,
      "vocab": 64000,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "01-ai/Yi-6B"
    ],
    "displayName": "Yi-6B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Yi-6B (01-ai/Yi-6B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 18,325 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "01_ai_yi_6b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 11008,
      "vocab": 64000,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "01-ai/Yi-Coder-9B-Chat"
    ],
    "displayName": "Yi-Coder 9B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Yi-Coder 9B (01-ai/Yi-Coder-9B-Chat) implements Causal Dense LLM Decoder via LlamaForCausalLM (48 layers, D=4096; 11,206 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "01_ai_yi_coder_9b_chat_arch",
      "hidden": 4096,
      "layers": 48,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 11008,
      "vocab": 64000,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "AI-MO/Kimina-Prover-Distill-8B"
    ],
    "displayName": "Kimina-Prover-Distill-8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Kimina-Prover-Distill-8B (AI-MO/Kimina-Prover-Distill-8B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=4096; 1,666 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ai_mo_kimina_prover_distill_8b_arch",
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
      "Aleph-Alpha/Kolibri-1"
    ],
    "displayName": "Kolibri-1 78B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Kolibri-1 78B (Aleph-Alpha/Kolibri-1) implements Sparse Mixture-of-Experts LLM via Kolibri1ForCausalLM (50 layers, D=2560; 10,284 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "aleph_alpha_kolibri_1_arch",
      "hidden": 2560,
      "layers": 50,
      "heads": 48,
      "kvHeads": 4,
      "vocab": 128000,
      "contextLength": 262144,
      "experts": 384,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "Alibaba-NLP/gte-Qwen2-7B-instruct"
    ],
    "displayName": "GTE Qwen2 7B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "GTE Qwen2 7B Instruct (Alibaba-NLP/gte-Qwen2-7B-instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 5,350 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "alibaba_nlp_gte_qwen2_7b_instruct_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 151646,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "Alibaba-NLP/gte-large-en-v1.5"
    ],
    "displayName": "GTE Large EN v1.5",
    "extendsSubFamily": "text.encoder_only_rope",
    "curatedSummary": "GTE Large EN v1.5 (Alibaba-NLP/gte-large-en-v1.5) implements Bidirectional RoPE Encoder via GteModel (24 layers, D=1024; 3,245,825 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "alibaba_nlp_gte_large_en_v1_5_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 30528,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "Alibaba-NLP/gte-multilingual-base"
    ],
    "displayName": "GTE Multilingual Base",
    "extendsSubFamily": "text.encoder_only_rope",
    "curatedSummary": "GTE Multilingual Base (Alibaba-NLP/gte-multilingual-base) implements Bidirectional RoPE Encoder via GteModel (12 layers, D=768; 13,273,163 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "alibaba_nlp_gte_multilingual_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 250048,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "Amazon-FMR/Ergo"
    ],
    "displayName": "Amazon Ergo 1.1T-A55B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Amazon Ergo 1.1T-A55B (Amazon-FMR/Ergo) implements Sparse Mixture-of-Experts LLM via ErgoForCausalLM (64 layers, D=8192; 51,784 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "amazon_fmr_ergo_arch",
      "hidden": 8192,
      "layers": 64,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 4096,
      "vocab": 262144,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "BAAI/bge-base-en-v1.5"
    ],
    "displayName": "bge-base-en-v1.5",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "bge-base-en-v1.5 (BAAI/bge-base-en-v1.5) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 8,554,530 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "baai_bge_base_en_v1_5_arch",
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
      "BAAI/bge-large-en-v1.5"
    ],
    "displayName": "BGE Large EN v1.5",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "BGE Large EN v1.5 (BAAI/bge-large-en-v1.5) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (24 layers, D=1024; 17,620,835 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "baai_bge_large_en_v1_5_arch",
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
      "BAAI/bge-m3"
    ],
    "displayName": "BGE-M3",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "BGE-M3 (BAAI/bge-m3) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaModel (24 layers, D=1024; 35,846,785 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "baai_bge_m3_arch",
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
      "BAAI/bge-reranker-base"
    ],
    "displayName": "bge-reranker-base",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "bge-reranker-base (BAAI/bge-reranker-base) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForSequenceClassification (12 layers, D=768; 1,271,740 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "baai_bge_reranker_base_arch",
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
      "BAAI/bge-reranker-large"
    ],
    "displayName": "BGE-Reranker-Large / Cross-Encoders",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "BGE-Reranker-Large / Cross-Encoders (BAAI/bge-reranker-large) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForSequenceClassification (24 layers, D=1024; 1,823,543 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "baai_bge_reranker_large_arch",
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
      "BAAI/bge-reranker-v2-m3"
    ],
    "displayName": "BGE Reranker v2 M3",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "BGE Reranker v2 M3 (BAAI/bge-reranker-v2-m3) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForSequenceClassification (24 layers, D=1024; 13,042,371 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "baai_bge_reranker_v2_m3_arch",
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
      "BAAI/bge-small-en-v1.5"
    ],
    "displayName": "BGE Small EN v1.5",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "BGE Small EN v1.5 (BAAI/bge-small-en-v1.5) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=384; 39,249,446 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "baai_bge_small_en_v1_5_arch",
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
      "BlinkDL/rwkv-7-world"
    ],
    "displayName": "RWKV-7 Goose",
    "extendsSubFamily": "text.linear_rnn_xlstm",
    "curatedSummary": "RWKV-7 Goose (BlinkDL/rwkv-7-world) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via Linear RNN & Matrix Memory LM (4 architectural stages, multi-stage latent tensor pipeline; 12,050 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "blinkdl_rwkv_7_world_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Linear RNN & Matrix Memory",
        "tooltip": "RWKV-7 Goose (BlinkDL/rwkv-7-world) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via Linear RNN & Matrix Memory LM (4 architectural stages, multi-stage latent tensor pipeline; 12,050 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "RWKV-7 Goose Live Walkthrough",
          "narration": "Traces RWKV-7 Goose across Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "blinkdl_rwkv_7_world_arc.spotlight",
          "title": "RWKV-7 Goose: Token Embedding + Token-Shift Mix",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_mix = mu * x_t + (1 - mu) * x_{t-1}",
          "narration": "Embeds tokens and blends adjacent timestep vectors (RWKV token shift or causal Conv1D stem) prior to linear recurrence. Configured on RWKV-7 Goose (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TOKEN SHIFT inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma).",
          "contrastTag": "RWKV-7 Goose",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ByteDance/Ouro-2.6B-Thinking"
    ],
    "displayName": "Ouro-Thinking 2.6B",
    "extendsSubFamily": "text.looped_recurrent_depth",
    "curatedSummary": "Ouro-Thinking 2.6B (ByteDance/Ouro-2.6B-Thinking) implements Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) via OuroForCausalLM (48 layers, D=2048; 12,081 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bytedance_ouro_2_6b_thinking_arch",
      "hidden": 2048,
      "layers": 48,
      "heads": 16,
      "kvHeads": 16,
      "intermediate": 5632,
      "vocab": 49152,
      "contextLength": 65536
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "48 layers / 16 heads (16 KV)",
        "tooltip": "Ouro-Thinking 2.6B (ByteDance/Ouro-2.6B-Thinking) implements Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) via OuroForCausalLM (48 layers, D=2048; 12,081 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Ouro-Thinking 2.6B Live Walkthrough",
          "narration": "Traces Ouro-Thinking 2.6B across Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) (48 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "bytedance_ouro_2_6b_thin.spotlight",
          "title": "Ouro-Thinking 2.6B: Token Embedding & Prelude Input Block",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "s_0 = PreludeLayers(E[x_ids])",
          "narration": "Encodes tokens through non-looped prelude Transformer layers to produce fixed input anchor s_0. Configured on Ouro-Thinking 2.6B (D=2048).",
          "insightCallout": "Transforms activations along PRELUDE IN inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn).",
          "contrastTag": "Ouro-Thinking 2.6B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ByteDance-Seed/Seed-Coder-8B-Instruct"
    ],
    "displayName": "Seed-Coder 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Seed-Coder 8B (ByteDance-Seed/Seed-Coder-8B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 6,042 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bytedance_seed_seed_coder_8b_instruct_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 155136,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "ByteDance-Seed/Seed-OSS-36B-Instruct"
    ],
    "displayName": "Seed-OSS-36B-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Seed-OSS-36B-Instruct (ByteDance-Seed/Seed-OSS-36B-Instruct) implements Causal Dense LLM Decoder via SeedOssForCausalLM (64 layers, D=5120; 61,493 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "bytedance_seed_seed_oss_36b_instruct_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 80,
      "kvHeads": 8,
      "intermediate": 27648,
      "vocab": 155136,
      "contextLength": 524288
    }
  },
  {
    "repoIds": [
      "CohereForAI/aya-23-8B"
    ],
    "displayName": "aya-23-8B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "aya-23-8B (CohereForAI/aya-23-8B) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 4,377 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "cohereforai_aya_23_8b_arch"
    }
  },
  {
    "repoIds": [
      "CohereForAI/aya-expanse-32b"
    ],
    "displayName": "Aya Expanse 32B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Aya Expanse 32B (CohereForAI/aya-expanse-32b) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 5,267 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "cohereforai_aya_expanse_32b_arch"
    }
  },
  {
    "repoIds": [
      "CohereForAI/aya-expanse-8b"
    ],
    "displayName": "Aya Expanse 8B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Aya Expanse 8B (CohereForAI/aya-expanse-8b) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 13,374 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "cohereforai_aya_expanse_8b_arch"
    }
  },
  {
    "repoIds": [
      "CohereForAI/c4ai-command-r-plus"
    ],
    "displayName": "c4ai-command-r-plus",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "c4ai-command-r-plus (CohereForAI/c4ai-command-r-plus) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 625 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "cohereforai_c4ai_command_r_plus_arch"
    }
  },
  {
    "repoIds": [
      "CohereForAI/c4ai-command-r-v01"
    ],
    "displayName": "c4ai-command-r-v01",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "c4ai-command-r-v01 (CohereForAI/c4ai-command-r-v01) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 59,775 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "cohereforai_c4ai_command_r_v01_arch"
    }
  }
])
