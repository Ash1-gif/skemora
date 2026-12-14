import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "maya-research/maya1"
    ],
    "displayName": "maya1",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "maya1 (maya-research/maya1) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=3072; 8,847 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "maya_research_maya1_arch",
      "hidden": 3072,
      "layers": 28,
      "heads": 24,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 156960,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "meituan-longcat/LongCat-2.5"
    ],
    "displayName": "LongCat-2.5 1.6T-A48B",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "LongCat-2.5 1.6T-A48B (meituan-longcat/LongCat-2.5) implements Sparse Mixture-of-Experts LLM via LongcatCausalLM (38 layers, D=8192; 5,177 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "meituan_longcat_longcat_2_5_arch",
      "hidden": 8192,
      "layers": 38,
      "heads": 64,
      "vocab": 163840,
      "contextLength": 524288,
      "experts": 768
    }
  },
  {
    "repoIds": [
      "meituan-longcat/LongCat-Flash-Lite"
    ],
    "displayName": "LongCat-Flash-Lite 68.5B-A3B",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "LongCat-Flash-Lite 68.5B-A3B (meituan-longcat/LongCat-Flash-Lite) implements Sparse Mixture-of-Experts LLM via LongcatFlashNgramForCausalLM (14 layers, D=3072; 1,880 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "meituan_longcat_longcat_flash_lite_arch",
      "hidden": 3072,
      "layers": 14,
      "heads": 32,
      "vocab": 131072,
      "contextLength": 327680,
      "experts": 256
    }
  },
  {
    "repoIds": [
      "meta-llama/CodeLlama-34b-Instruct-hf"
    ],
    "displayName": "CodeLlama 34B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "CodeLlama 34B (meta-llama/CodeLlama-34b-Instruct-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 263 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "meta_llama_codellama_34b_instruct_hf_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/CodeLlama-70b-Instruct-hf"
    ],
    "displayName": "CodeLlama 70B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "CodeLlama 70B (meta-llama/CodeLlama-70b-Instruct-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 194 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "meta_llama_codellama_70b_instruct_hf_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/CodeLlama-7b-Instruct-hf"
    ],
    "displayName": "CodeLlama 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "CodeLlama 7B (meta-llama/CodeLlama-7b-Instruct-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 1,441 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "meta_llama_codellama_7b_instruct_hf_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/CodeLlama-7b-hf"
    ],
    "displayName": "CodeLlama-7b-hf",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "CodeLlama-7b-hf (meta-llama/CodeLlama-7b-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 295 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "meta_llama_codellama_7b_hf_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-2-13b-chat-hf"
    ],
    "displayName": "Llama-2-13b-chat-hf",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-2-13b-chat-hf (meta-llama/Llama-2-13b-chat-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 152,759 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_llama_llama_2_13b_chat_hf_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-2-13b-hf"
    ],
    "displayName": "Llama 2 13B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 2 13B (meta-llama/Llama-2-13b-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 11,009 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "meta_llama_llama_2_13b_hf_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-2-70b-chat-hf"
    ],
    "displayName": "Llama-2-70b-chat-hf",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-2-70b-chat-hf (meta-llama/Llama-2-70b-chat-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 2,383 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "meta_llama_llama_2_70b_chat_hf_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-2-70b-hf"
    ],
    "displayName": "Llama 2 70B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 2 70B (meta-llama/Llama-2-70b-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 15,019 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "meta_llama_llama_2_70b_hf_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-2-7b-chat-hf"
    ],
    "displayName": "Llama-2-7b-chat-hf",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-2-7b-chat-hf (meta-llama/Llama-2-7b-chat-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 79,094 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "meta_llama_llama_2_7b_chat_hf_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-2-7b-hf"
    ],
    "displayName": "Llama 2 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 2 7B (meta-llama/Llama-2-7b-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 146,751 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_llama_llama_2_7b_hf_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.1-405B-Instruct"
    ],
    "displayName": "Llama 3.1 405B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3.1 405B Instruct (meta-llama/Llama-3.1-405B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 15,628 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "meta_llama_llama_3_1_405b_instruct_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.1-70B-Instruct"
    ],
    "displayName": "Llama 3.1 70B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3.1 70B Instruct (meta-llama/Llama-3.1-70B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 371,800 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_llama_llama_3_1_70b_instruct_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.1-8B-Instruct"
    ],
    "displayName": "Llama 3.1 8B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3.1 8B Instruct (meta-llama/Llama-3.1-8B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 3,443,437 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "meta_llama_llama_3_1_8b_instruct_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.1-8B"
    ],
    "displayName": "Llama-3.1-8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-3.1-8B (meta-llama/Llama-3.1-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 385,159 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_llama_llama_3_1_8b_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.2-1B-Instruct"
    ],
    "displayName": "Llama 3.2 1B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3.2 1B Instruct (meta-llama/Llama-3.2-1B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 1,492,136 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "meta_llama_llama_3_2_1b_instruct_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.2-1B"
    ],
    "displayName": "Llama 3.2 1B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3.2 1B (meta-llama/Llama-3.2-1B) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 512,973 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_llama_llama_3_2_1b_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.2-3B-Instruct"
    ],
    "displayName": "Llama 3.2 3B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3.2 3B Instruct (meta-llama/Llama-3.2-3B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 577,929 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_llama_llama_3_2_3b_instruct_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.2-3B"
    ],
    "displayName": "Llama 3.2 3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3.2 3B (meta-llama/Llama-3.2-3B) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 288,341 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_llama_llama_3_2_3b_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.3-70B-Instruct"
    ],
    "displayName": "Llama 3.3 70B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3.3 70B Instruct (meta-llama/Llama-3.3-70B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 366,004 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_llama_llama_3_3_70b_instruct_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-Guard-3-8B"
    ],
    "displayName": "Llama Guard 3 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama Guard 3 8B (meta-llama/Llama-Guard-3-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 83,168 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "meta_llama_llama_guard_3_8b_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-Prompt-Guard-2-86M"
    ],
    "displayName": "Llama-Prompt-Guard-2-86M",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "Llama-Prompt-Guard-2-86M (meta-llama/Llama-Prompt-Guard-2-86M) implements Bidirectional Encoder (Post-LN / Classic) via DebertaV2ForSequenceClassification (3 architectural stages, multi-stage latent tensor pipeline; 107,542 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "meta_llama_llama_prompt_guard_2_86m_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Meta-Llama-3-70B-Instruct"
    ],
    "displayName": "Llama 3 70B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3 70B Instruct (meta-llama/Meta-Llama-3-70B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 40,643 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "meta_llama_meta_llama_3_70b_instruct_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Meta-Llama-3-8B-Instruct"
    ],
    "displayName": "Llama 3 8B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3 8B Instruct (meta-llama/Meta-Llama-3-8B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 557,438 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_llama_meta_llama_3_8b_instruct_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Meta-Llama-3-8B"
    ],
    "displayName": "Llama 3 8B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama 3 8B (meta-llama/Meta-Llama-3-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 111,529 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "meta_llama_meta_llama_3_8b_arch"
    }
  },
  {
    "repoIds": [
      "meta-models/Muse-Glimmer-30B"
    ],
    "displayName": "Muse Glimmer 30B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Muse Glimmer 30B (meta-models/Muse-Glimmer-30B) implements Sparse Mixture-of-Experts LLM via MuseGlimmerForConditionalGeneration (52 layers, D=6656; 159,633 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_models_muse_glimmer_30b_arch",
      "hidden": 6656,
      "layers": 52,
      "heads": 32,
      "kvHeads": 2,
      "intermediate": 19968,
      "vocab": 202048,
      "contextLength": 131072
    }
  }
])
