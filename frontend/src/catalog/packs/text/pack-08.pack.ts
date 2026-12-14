import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "allenai/Olmo-3-1025-7B"
    ],
    "displayName": "OLMo 3 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OLMo 3 7B (allenai/Olmo-3-1025-7B) implements Causal Dense LLM Decoder via Olmo3ForCausalLM (32 layers, D=4096; 109,923 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "allenai_olmo_3_1025_7b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 100278,
      "contextLength": 65536
    }
  },
  {
    "repoIds": [
      "allenai/Olmo-3-1125-32B"
    ],
    "displayName": "OLMo 3 32B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OLMo 3 32B (allenai/Olmo-3-1125-32B) implements Causal Dense LLM Decoder via Olmo3ForCausalLM (64 layers, D=5120; 33,565 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "allenai_olmo_3_1125_32b_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 40,
      "kvHeads": 8,
      "intermediate": 27648,
      "vocab": 100278,
      "contextLength": 65536
    }
  },
  {
    "repoIds": [
      "allenai/led-large-16384"
    ],
    "displayName": "LED Large 16384",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "LED Large 16384 (allenai/led-large-16384) implements Sequence-to-Sequence Encoder-Decoder via LEDForConditionalGeneration (12 layers, D=1024; 1,109 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "allenai_led_large_16384_arch",
      "hidden": 1024,
      "layers": 12,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 50265
    }
  },
  {
    "repoIds": [
      "allenai/longformer-base-4096"
    ],
    "displayName": "Longformer",
    "extendsSubFamily": "text.efficient_attention_encoder",
    "curatedSummary": "Longformer (allenai/longformer-base-4096) implements Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) via Sub-Quadratic Long-Context (12 layers, D=768; 704,074 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "allenai_longformer_base_4096_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50265,
      "contextLength": 4098
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "Longformer (allenai/longformer-base-4096) implements Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) via Sub-Quadratic Long-Context (12 layers, D=768; 704,074 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Longformer Live Walkthrough",
          "narration": "Traces Longformer across Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "allenai_longformer_base_.spotlight",
          "title": "Longformer: Long-Context Token + Global Mask Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = E[tokens] + P_pos[0..S]",
          "narration": "Encodes long multi-page sequences up to 4k-16k positions while marking global [CLS]/question summary tokens. Configured on Longformer (D=768).",
          "insightCallout": "Transforms activations along LONG EMBED inside Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom).",
          "contrastTag": "Longformer",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "allenai/olmicro-2.7b-base"
    ],
    "displayName": "Olmicro 2.7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Olmicro 2.7B (allenai/olmicro-2.7b-base) implements Causal Dense LLM Decoder via OlmicroForCausalLM (30 layers, D=1536; 42,293 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "allenai_olmicro_2_7b_base_arch",
      "hidden": 1536,
      "layers": 30,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 100352,
      "contextLength": 65536
    }
  },
  {
    "repoIds": [
      "allenai/scibert_scivocab_uncased"
    ],
    "displayName": "SciBERT",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "SciBERT (allenai/scibert_scivocab_uncased) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 270,191 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "allenai_scibert_scivocab_uncased_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 31090,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "allenai/specter2_base"
    ],
    "displayName": "SPECTER2 Base",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "SPECTER2 Base (allenai/specter2_base) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 1,012,371 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "allenai_specter2_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 31090,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "allenai/wildguard"
    ],
    "displayName": "WildGuard 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "WildGuard 7B (allenai/wildguard) implements Causal Dense LLM Decoder via MistralForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 154,280 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "allenai_wildguard_arch"
    }
  },
  {
    "repoIds": [
      "almanach/camembert-base"
    ],
    "displayName": "CamemBERT",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "CamemBERT (almanach/camembert-base) implements Bidirectional Encoder (Post-LN / Classic) via CamembertForMaskedLM (12 layers, D=768; 915,210 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "almanach_camembert_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 32005,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "alpindale/WizardLM-2-8x22B"
    ],
    "displayName": "WizardLM-2 8x22B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "WizardLM-2 8x22B (alpindale/WizardLM-2-8x22B) implements Sparse Mixture-of-Experts LLM via MixtralForCausalLM (56 layers, D=6144; 10,791 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "alpindale_wizardlm_2_8x22b_arch",
      "hidden": 6144,
      "layers": 56,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 16384,
      "vocab": 32000,
      "contextLength": 65536,
      "experts": 8,
      "activeExperts": 2
    }
  },
  {
    "repoIds": [
      "amazon/chronos-t5-base"
    ],
    "displayName": "Chronos T5 Base",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "Chronos T5 Base (amazon/chronos-t5-base) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=768; 600,739 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "amazon_chronos_t5_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 4096,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "amazon/chronos-t5-large"
    ],
    "displayName": "Amazon Chronos T5 Large",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "Amazon Chronos T5 Large (amazon/chronos-t5-large) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=1024; 32,639 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "amazon_chronos_t5_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "vocab": 4096,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "amazon/chronos-t5-small"
    ],
    "displayName": "Chronos T5 Small",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "Chronos T5 Small (amazon/chronos-t5-small) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (6 layers, D=512; 481,302 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "amazon_chronos_t5_small_arch",
      "hidden": 512,
      "layers": 6,
      "heads": 8,
      "vocab": 4096,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "amd/Instella-MoE-16B-A3B-Base"
    ],
    "displayName": "Instella-MoE 16B-A3B",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "Instella-MoE 16B-A3B (amd/Instella-MoE-16B-A3B-Base) implements Sparse Mixture-of-Experts LLM via InstellaMoEForCausalLM (27 layers, D=2048; 346 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "amd_instella_moe_16b_a3b_base_arch",
      "hidden": 2048,
      "layers": 27,
      "heads": 16,
      "kvHeads": 16,
      "intermediate": 10944,
      "vocab": 128896,
      "contextLength": 65536,
      "experts": 64,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "answerdotai/ModernBERT-base"
    ],
    "displayName": "ModernBERT Base",
    "extendsSubFamily": "text.encoder_only_rope",
    "curatedSummary": "ModernBERT Base (answerdotai/ModernBERT-base) implements Bidirectional RoPE Encoder via ModernBertForMaskedLM (22 layers, D=768; 2,586,739 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "answerdotai_modernbert_base_arch",
      "hidden": 768,
      "layers": 22,
      "heads": 12,
      "intermediate": 1152,
      "vocab": 50368,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "answerdotai/ModernBERT-large"
    ],
    "displayName": "ModernBERT Large",
    "extendsSubFamily": "text.encoder_only_rope",
    "curatedSummary": "ModernBERT Large (answerdotai/ModernBERT-large) implements Bidirectional RoPE Encoder via ModernBertForMaskedLM (28 layers, D=1024; 480,215 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "answerdotai_modernbert_large_arch",
      "hidden": 1024,
      "layers": 28,
      "heads": 16,
      "intermediate": 2624,
      "vocab": 50368,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "arcee-ai/Trinity-Large-Base"
    ],
    "displayName": "Arcee AI Trinity Large 400B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Arcee AI Trinity Large 400B (arcee-ai/Trinity-Large-Base) implements Sparse Mixture-of-Experts LLM via AfmoeForCausalLM (60 layers, D=3072; 2,067 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "arcee_ai_trinity_large_base_arch",
      "hidden": 3072,
      "layers": 60,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 200192,
      "contextLength": 262144,
      "experts": 256,
      "activeExperts": 4
    }
  },
  {
    "repoIds": [
      "badtheorylabs/BTL-3"
    ],
    "displayName": "BTL-3 27B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "BTL-3 27B (badtheorylabs/BTL-3) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 89 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "badtheorylabs_btl_3_arch"
    }
  },
  {
    "repoIds": [
      "baichuan-inc/Baichuan2-13B-Chat"
    ],
    "displayName": "Baichuan 2 13B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Baichuan 2 13B (baichuan-inc/Baichuan2-13B-Chat) implements Causal Dense LLM Decoder via BaichuanForCausalLM (40 layers, D=5120; 7,810 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "baichuan_inc_baichuan2_13b_chat_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "intermediate": 13696,
      "vocab": 125696,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "baichuan-inc/Baichuan2-7B-Chat"
    ],
    "displayName": "Baichuan2-7B-Chat",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Baichuan2-7B-Chat (baichuan-inc/Baichuan2-7B-Chat) implements Causal Dense LLM Decoder via BaichuanForCausalLM (32 layers, D=4096; 46,902 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "baichuan_inc_baichuan2_7b_chat_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "intermediate": 11008,
      "vocab": 125696,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "baidu/ERNIE-4.5-21B-A3B-PT"
    ],
    "displayName": "ERNIE-4.5-21B-A3B-PT",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "ERNIE-4.5-21B-A3B-PT (baidu/ERNIE-4.5-21B-A3B-PT) implements Sparse Mixture-of-Experts LLM via Ernie4_5_MoeForCausalLM (28 layers, D=2560; 25,245 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "baidu_ernie_4_5_21b_a3b_pt_arch",
      "hidden": 2560,
      "layers": 28,
      "heads": 20,
      "kvHeads": 4,
      "intermediate": 12288,
      "vocab": 103424,
      "contextLength": 131072,
      "experts": 64
    }
  },
  {
    "repoIds": [
      "baidu/ERNIE-4.5-300B-A47B-PT"
    ],
    "displayName": "ERNIE 4.5",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "ERNIE 4.5 (baidu/ERNIE-4.5-300B-A47B-PT) implements Sparse Mixture-of-Experts LLM via Ernie4_5_MoeForCausalLM (54 layers, D=8192; 3,035 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "baidu_ernie_4_5_300b_a47b_pt_arch",
      "hidden": 8192,
      "layers": 54,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 28672,
      "vocab": 103424,
      "contextLength": 131072,
      "experts": 64
    }
  },
  {
    "repoIds": [
      "baidu/ERNIE-5.5-Flash-Base"
    ],
    "displayName": "ERNIE 5.5 Flash Base",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "ERNIE 5.5 Flash Base (baidu/ERNIE-5.5-Flash-Base) implements Sparse Mixture-of-Experts LLM via Ernie5_5_MoeForCausalLM (43 layers, D=4096; 6,376 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "baidu_ernie_5_5_flash_base_arch",
      "hidden": 4096,
      "layers": 43,
      "heads": 64,
      "kvHeads": 1,
      "intermediate": 14336,
      "vocab": 201216,
      "contextLength": 1048576,
      "experts": 512,
      "activeExperts": 10
    }
  },
  {
    "repoIds": [
      "bartowski/Llama-3.2-3B-Instruct-GGUF"
    ],
    "displayName": "Llama-3.2-3B-Instruct-GGUF",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-3.2-3B-Instruct-GGUF (bartowski/Llama-3.2-3B-Instruct-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 191,520 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "bartowski_llama_3_2_3b_instruct_gguf_arch"
    }
  },
  {
    "repoIds": [
      "bartowski/Qwen2.5-Coder-7B-Instruct-GGUF"
    ],
    "displayName": "Qwen2.5-Coder-7B-Instruct-GGUF",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen2.5-Coder-7B-Instruct-GGUF (bartowski/Qwen2.5-Coder-7B-Instruct-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 120,562 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "bartowski_qwen2_5_coder_7b_instruct_gguf_arch"
    }
  },
  {
    "repoIds": [
      "berkeley-nest/Starling-LM-7B-alpha"
    ],
    "displayName": "Starling-LM-7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Starling-LM-7B (berkeley-nest/Starling-LM-7B-alpha) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 1,721 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "berkeley_nest_starling_lm_7b_alpha_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 32002,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "bigcode/santacoder"
    ],
    "displayName": "SantaCoder",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "SantaCoder (bigcode/santacoder) implements Causal Dense LLM Decoder via GPT2LMHeadCustomModel (24 layers, D=2048; 6,625 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bigcode_santacoder_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 16,
      "intermediate": 8192,
      "vocab": 49280,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "bigcode/starcoder"
    ],
    "displayName": "StarCoder 15.5B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "StarCoder 15.5B (bigcode/starcoder) implements Causal Dense LLM Decoder via GPTBigCodeForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 3,798 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bigcode_starcoder_arch"
    }
  }
])
