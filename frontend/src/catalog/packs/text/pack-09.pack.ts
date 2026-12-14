import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "bigcode/starcoder2-15b"
    ],
    "displayName": "StarCoder2 15B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "StarCoder2 15B (bigcode/starcoder2-15b) implements Causal Dense LLM Decoder via Starcoder2ForCausalLM (40 layers, D=6144; 4,724 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bigcode_starcoder2_15b_arch",
      "hidden": 6144,
      "layers": 40,
      "heads": 48,
      "kvHeads": 4,
      "intermediate": 24576,
      "vocab": 49152,
      "contextLength": 16384
    }
  },
  {
    "repoIds": [
      "bigcode/starcoder2-3b"
    ],
    "displayName": "StarCoder2 3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "StarCoder2 3B (bigcode/starcoder2-3b) implements Causal Dense LLM Decoder via Starcoder2ForCausalLM (30 layers, D=3072; 29,347 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "bigcode_starcoder2_3b_arch",
      "hidden": 3072,
      "layers": 30,
      "heads": 24,
      "kvHeads": 2,
      "intermediate": 12288,
      "vocab": 49152,
      "contextLength": 16384
    }
  },
  {
    "repoIds": [
      "bigcode/starcoder2-7b"
    ],
    "displayName": "StarCoder2 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "StarCoder2 7B (bigcode/starcoder2-7b) implements Causal Dense LLM Decoder via Starcoder2ForCausalLM (32 layers, D=4608; 13,298 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bigcode_starcoder2_7b_arch",
      "hidden": 4608,
      "layers": 32,
      "heads": 36,
      "kvHeads": 4,
      "intermediate": 18432,
      "vocab": 49152,
      "contextLength": 16384
    }
  },
  {
    "repoIds": [
      "bigscience/bloom-560m"
    ],
    "displayName": "bloom-560m",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "bloom-560m (bigscience/bloom-560m) implements Causal Dense LLM Decoder via BloomForCausalLM (24 layers, multi-stage latent tensor pipeline; 446,663 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "bigscience_bloom_560m_arch",
      "layers": 24,
      "heads": 16,
      "vocab": 250880
    }
  },
  {
    "repoIds": [
      "bigscience/bloom"
    ],
    "displayName": "BLOOM 176B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "BLOOM 176B (bigscience/bloom) implements Causal Dense LLM Decoder via BloomForCausalLM (70 layers, multi-stage latent tensor pipeline; 6,216 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bigscience_bloom_arch",
      "layers": 70,
      "heads": 112,
      "vocab": 250880
    }
  },
  {
    "repoIds": [
      "bigscience/bloomz-7b1"
    ],
    "displayName": "BLOOMZ 7B1",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "BLOOMZ 7B1 (bigscience/bloomz-7b1) implements Causal Dense LLM Decoder via BloomForCausalLM (30 layers, multi-stage latent tensor pipeline; 2,329 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bigscience_bloomz_7b1_arch",
      "layers": 30,
      "heads": 32,
      "vocab": 250880
    }
  },
  {
    "repoIds": [
      "bigscience/mt0-base"
    ],
    "displayName": "mt0-base",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "mt0-base (bigscience/mt0-base) implements Sequence-to-Sequence Encoder-Decoder via MT5ForConditionalGeneration (12 layers, D=768; 2,178 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bigscience_mt0_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 250112
    }
  },
  {
    "repoIds": [
      "canopylabs/orpheus-3b-0.1-ft"
    ],
    "displayName": "Orpheus-TTS 3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Orpheus-TTS 3B (canopylabs/orpheus-3b-0.1-ft) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 13,782 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "canopylabs_orpheus_3b_0_1_ft_arch"
    }
  },
  {
    "repoIds": [
      "cardiffnlp/twitter-roberta-base-sentiment-latest"
    ],
    "displayName": "twitter-roberta-base-sentiment-latest",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "twitter-roberta-base-sentiment-latest (cardiffnlp/twitter-roberta-base-sentiment-latest) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForSequenceClassification (12 layers, D=768; 2,113,686 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "cardiffnlp_twitter_roberta_base_sentiment_latest_arch",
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
      "codellama/CodeLlama-34b-Instruct-hf"
    ],
    "displayName": "Code Llama 34B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Code Llama 34B Instruct (codellama/CodeLlama-34b-Instruct-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (48 layers, D=8192; 19,192 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "codellama_codellama_34b_instruct_hf_arch",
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
      "codellama/CodeLlama-70b-Instruct-hf"
    ],
    "displayName": "Code Llama 70B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Code Llama 70B Instruct (codellama/CodeLlama-70b-Instruct-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 1,487 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "codellama_codellama_70b_instruct_hf_arch",
      "hidden": 8192,
      "layers": 80,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 28672,
      "vocab": 32016,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "cognitivecomputations/dolphin-2.9-llama3-8b"
    ],
    "displayName": "Dolphin 2.9 Llama 3 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Dolphin 2.9 Llama 3 8B (cognitivecomputations/dolphin-2.9-llama3-8b) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 2,761 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "cognitivecomputations_dolphin_2_9_llama3_8b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 128258,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "colbert-ir/colbertv2.0"
    ],
    "displayName": "ColBERT v2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "ColBERT v2 (colbert-ir/colbertv2.0) implements Bidirectional Encoder (Post-LN / Classic) via HF_ColBERT (12 layers, D=768; 950,409 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "colbert_ir_colbertv2_0_arch",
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
      "cross-encoder/ms-marco-MiniLM-L-12-v2"
    ],
    "displayName": "ms-marco-MiniLM-L-12-v2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "ms-marco-MiniLM-L-12-v2 (cross-encoder/ms-marco-MiniLM-L-12-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertForSequenceClassification (12 layers, D=384; 1,066,011 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "cross_encoder_ms_marco_minilm_l_12_v2_arch",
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
      "cross-encoder/ms-marco-MiniLM-L6-v2"
    ],
    "displayName": "MS MARCO MiniLM L6 v2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "MS MARCO MiniLM L6 v2 (cross-encoder/ms-marco-MiniLM-L6-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertForSequenceClassification (6 layers, D=384; 49,812,862 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "cross_encoder_ms_marco_minilm_l6_v2_arch",
      "hidden": 384,
      "layers": 6,
      "heads": 12,
      "intermediate": 1536,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "ctheodoris/Geneformer"
    ],
    "displayName": "Geneformer",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "Geneformer (ctheodoris/Geneformer) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (18 layers, D=1152; 1,619 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ctheodoris_geneformer_arch",
      "hidden": 1152,
      "layers": 18,
      "heads": 18,
      "intermediate": 4608,
      "vocab": 20275,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-Coder-V2-Instruct"
    ],
    "displayName": "DeepSeek-Coder-V2 (236B)",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek-Coder-V2 (236B) (deepseek-ai/DeepSeek-Coder-V2-Instruct) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV2ForCausalLM (60 layers, D=5120; 3,321 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "deepseek_ai_deepseek_coder_v2_instruct_arch",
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
      "deepseek-ai/DeepSeek-Coder-V2-Lite-Instruct"
    ],
    "displayName": "DeepSeek-Coder-V2 Lite",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek-Coder-V2 Lite (deepseek-ai/DeepSeek-Coder-V2-Lite-Instruct) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV2ForCausalLM (27 layers, D=2048; 64,891 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "deepseek_ai_deepseek_coder_v2_lite_instruct_arch",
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
      "deepseek-ai/DeepSeek-Prover-V1.5-RL"
    ],
    "displayName": "DeepSeek-Prover-V1.5",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-Prover-V1.5 (deepseek-ai/DeepSeek-Prover-V1.5-RL) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=4096; 2,445 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "deepseek_ai_deepseek_prover_v1_5_rl_arch",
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
      "deepseek-ai/DeepSeek-Prover-V2-671B"
    ],
    "displayName": "DeepSeek-Prover-V2 671B",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek-Prover-V2 671B (deepseek-ai/DeepSeek-Prover-V2-671B) implements Sparse Mixture-of-Experts LLM via DeepseekV3ForCausalLM (61 layers, D=7168; 1,918 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "deepseek_ai_deepseek_prover_v2_671b_arch",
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
      "deepseek-ai/DeepSeek-R1-0528"
    ],
    "displayName": "DeepSeek-R1-0528",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek-R1-0528 (deepseek-ai/DeepSeek-R1-0528) implements Sparse Mixture-of-Experts LLM via DeepseekV3ForCausalLM (61 layers, D=7168; 128,684 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "deepseek_ai_deepseek_r1_0528_arch",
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
      "deepseek-ai/DeepSeek-R1-Distill-Llama-70B"
    ],
    "displayName": "DeepSeek-R1-Distill-Llama-70B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-R1-Distill-Llama-70B (deepseek-ai/DeepSeek-R1-Distill-Llama-70B) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 15,531 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "deepseek_ai_deepseek_r1_distill_llama_70b_arch",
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
      "deepseek-ai/DeepSeek-R1-Distill-Llama-8B"
    ],
    "displayName": "DeepSeek-R1-Distill-Llama-8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-R1-Distill-Llama-8B (deepseek-ai/DeepSeek-R1-Distill-Llama-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 62,624 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "deepseek_ai_deepseek_r1_distill_llama_8b_arch",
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
      "deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B"
    ],
    "displayName": "DeepSeek-R1-Distill-Qwen-1.5B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-R1-Distill-Qwen-1.5B (deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=1536; 507,127 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "deepseek_ai_deepseek_r1_distill_qwen_1_5b_arch",
      "hidden": 1536,
      "layers": 28,
      "heads": 12,
      "kvHeads": 2,
      "intermediate": 8960,
      "vocab": 151936,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-R1-Distill-Qwen-14B"
    ],
    "displayName": "DeepSeek-R1-Distill-Qwen-14B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-R1-Distill-Qwen-14B (deepseek-ai/DeepSeek-R1-Distill-Qwen-14B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (48 layers, D=5120; 54,123 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "deepseek_ai_deepseek_r1_distill_qwen_14b_arch",
      "hidden": 5120,
      "layers": 48,
      "heads": 40,
      "kvHeads": 8,
      "intermediate": 13824,
      "vocab": 152064,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-R1-Distill-Qwen-32B"
    ],
    "displayName": "DeepSeek-R1-Distill-Qwen-32B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-R1-Distill-Qwen-32B (deepseek-ai/DeepSeek-R1-Distill-Qwen-32B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (64 layers, D=5120; 718,267 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "deepseek_ai_deepseek_r1_distill_qwen_32b_arch",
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
      "deepseek-ai/DeepSeek-R1-Distill-Qwen-7B"
    ],
    "displayName": "DeepSeek-R1-Distill-Qwen-7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-R1-Distill-Qwen-7B (deepseek-ai/DeepSeek-R1-Distill-Qwen-7B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 271,603 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "deepseek_ai_deepseek_r1_distill_qwen_7b_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-R1-Zero"
    ],
    "displayName": "DeepSeek-R1-Zero",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "DeepSeek-R1-Zero (deepseek-ai/DeepSeek-R1-Zero) implements Sparse Mixture-of-Experts LLM via DeepseekV3ForCausalLM (61 layers, D=7168; 7,725 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "deepseek_ai_deepseek_r1_zero_arch",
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
  }
])
