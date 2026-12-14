import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "WizardLMTeam/WizardCoder-15B-V1.0"
    ],
    "displayName": "WizardCoder 15B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "WizardCoder 15B (WizardLMTeam/WizardCoder-15B-V1.0) implements Causal Dense LLM Decoder via GPTBigCodeForCausalLM (40 layers, D=6144; 1,200 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "wizardlmteam_wizardcoder_15b_v1_0_arch",
      "hidden": 6144,
      "layers": 40,
      "heads": 48,
      "intermediate": 24576,
      "vocab": 49153,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "WizardLMTeam/WizardMath-7B-V1.1"
    ],
    "displayName": "WizardMath-7B-V1.1",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "WizardMath-7B-V1.1 (WizardLMTeam/WizardMath-7B-V1.1) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 465 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "wizardlmteam_wizardmath_7b_v1_1_arch",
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
      "XiaomiMiMo/MiMo-7B-RL"
    ],
    "displayName": "MiMo-7B-RL",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "MiMo-7B-RL (XiaomiMiMo/MiMo-7B-RL) implements Causal Dense LLM Decoder via MiMoForCausalLM (36 layers, D=4096; 28,183 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "xiaomimimo_mimo_7b_rl_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 11008,
      "vocab": 151680,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "XiaomiMiMo/MiMo-V2-Flash"
    ],
    "displayName": "Xiaomi MiMo-V2-Flash 309B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Xiaomi MiMo-V2-Flash 309B (XiaomiMiMo/MiMo-V2-Flash) implements Sparse Mixture-of-Experts LLM via MiMoV2FlashForCausalLM (48 layers, D=4096; 8,071 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "xiaomimimo_mimo_v2_flash_arch",
      "hidden": 4096,
      "layers": 48,
      "heads": 64,
      "kvHeads": 4,
      "intermediate": 16384,
      "vocab": 152576,
      "contextLength": 262144,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "XiaomiMiMo/MiMo-V2.5-Pro"
    ],
    "displayName": "Xiaomi MiMo-V2.5-Pro 1.02T",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Xiaomi MiMo-V2.5-Pro 1.02T (XiaomiMiMo/MiMo-V2.5-Pro) implements Sparse Mixture-of-Experts LLM via MiMoV2ForCausalLM (70 layers, D=6144; 14,190 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "xiaomimimo_mimo_v2_5_pro_arch",
      "hidden": 6144,
      "layers": 70,
      "heads": 128,
      "kvHeads": 8,
      "intermediate": 16384,
      "vocab": 152576,
      "contextLength": 1048576,
      "experts": 384,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "XiaomiMiMo/MiMo-V2.5"
    ],
    "displayName": "Xiaomi MiMo-V2.5 310B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Xiaomi MiMo-V2.5 310B (XiaomiMiMo/MiMo-V2.5) implements Sparse Mixture-of-Experts LLM via MiMoV2ForCausalLM (48 layers, D=4096; 12,213 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "xiaomimimo_mimo_v2_5_arch",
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
      "XiaomiMiMo/MiMo-V2.6-Flash-RL"
    ],
    "displayName": "Xiaomi MiMo-V2.6-Flash-RL 309B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Xiaomi MiMo-V2.6-Flash-RL 309B (XiaomiMiMo/MiMo-V2.6-Flash-RL) implements Sparse Mixture-of-Experts LLM via MiMoV2ForCausalLM (48 layers, D=4096; 46,512 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "xiaomimimo_mimo_v2_6_flash_rl_arch",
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
      "XiaomiMiMo/MiMo-V2.6-Pro-RL"
    ],
    "displayName": "Xiaomi MiMo-V2.6-Pro-RL 1.02T",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Xiaomi MiMo-V2.6-Pro-RL 1.02T (XiaomiMiMo/MiMo-V2.6-Pro-RL) implements Sparse Mixture-of-Experts LLM via MiMoV2ForCausalLM (70 layers, D=6144; 35,086 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "xiaomimimo_mimo_v2_6_pro_rl_arch",
      "hidden": 6144,
      "layers": 70,
      "heads": 128,
      "kvHeads": 8,
      "intermediate": 16384,
      "vocab": 152576,
      "contextLength": 1048576,
      "experts": 384,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "Zyphra/ZAYA1-8B"
    ],
    "displayName": "P2 (Gallery)",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "P2 (Gallery) (Zyphra/ZAYA1-8B) implements Sparse Mixture-of-Experts LLM via ZayaForCausalLM (40 layers, D=2048; 4,809 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "zyphra_zaya1_8b_arch",
      "hidden": 2048,
      "layers": 40,
      "heads": 8,
      "kvHeads": 2,
      "vocab": 262272,
      "contextLength": 131072,
      "experts": 16,
      "activeExperts": 1
    }
  },
  {
    "repoIds": [
      "Zyphra/Zamba2-7B-instruct"
    ],
    "displayName": "Zamba2-7B",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Zamba2-7B (Zyphra/Zamba2-7B-instruct) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via Zamba2ForCausalLM (81 layers, D=3584; 12,160 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "zyphra_zamba2_7b_instruct_arch",
      "hidden": 3584,
      "layers": 81,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 14336,
      "vocab": 32000,
      "contextLength": 4096
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "81 layers / 32 heads (32 KV)",
        "tooltip": "Zamba2-7B (Zyphra/Zamba2-7B-instruct) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via Zamba2ForCausalLM (81 layers, D=3584; 12,160 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Zamba2-7B Live Walkthrough",
          "narration": "Traces Zamba2-7B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (81 layers, D=3584)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "zyphra_zamba2_7b_instruc.spotlight",
          "title": "Zamba2-7B: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Zamba2-7B (D=3584).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Zamba2-7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "aaditya/Llama3-OpenBioLLM-70B"
    ],
    "displayName": "Llama3-OpenBioLLM-70B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama3-OpenBioLLM-70B (aaditya/Llama3-OpenBioLLM-70B) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 817 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "aaditya_llama3_openbiollm_70b_arch",
      "hidden": 8192,
      "layers": 80,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 28672,
      "vocab": 128256,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "agentica-org/DeepCoder-14B-Preview"
    ],
    "displayName": "DeepCoder-14B-Preview",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepCoder-14B-Preview (agentica-org/DeepCoder-14B-Preview) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (48 layers, D=5120; 1,137 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "agentica_org_deepcoder_14b_preview_arch",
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
      "agentica-org/DeepSWE-Preview"
    ],
    "displayName": "DeepSWE 32B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSWE 32B (agentica-org/DeepSWE-Preview) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (64 layers, D=5120; 783 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "agentica_org_deepswe_preview_arch",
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
      "ai-sage/GigaChat4-708B-A41B"
    ],
    "displayName": "GigaChat 4 708B-A41B",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "GigaChat 4 708B-A41B (ai-sage/GigaChat4-708B-A41B) implements Sparse Mixture-of-Experts LLM via GigaChat4ForCausalLM (64 layers, D=7168; 3,475 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ai_sage_gigachat4_708b_a41b_arch",
      "hidden": 7168,
      "layers": 64,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 18432,
      "vocab": 128256,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "ai21labs/AI21-Jamba-1.5-Large"
    ],
    "displayName": "AI21 Jamba 1.5 Large",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "AI21 Jamba 1.5 Large (ai21labs/AI21-Jamba-1.5-Large) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via JambaForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 14 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ai21labs_ai21_jamba_1_5_large_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Scheduled Hybrid SSM +",
        "tooltip": "AI21 Jamba 1.5 Large (ai21labs/AI21-Jamba-1.5-Large) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via JambaForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 14 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "AI21 Jamba 1.5 Large Live Walkthrough",
          "narration": "Traces AI21 Jamba 1.5 Large across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ai21labs_ai21_jamba_1_5_.spotlight",
          "title": "AI21 Jamba 1.5 Large: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on AI21 Jamba 1.5 Large (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "AI21 Jamba 1.5 Large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ai21labs/AI21-Jamba-1.5-Mini"
    ],
    "displayName": "AI21 Jamba 1.5 Mini",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "AI21 Jamba 1.5 Mini (ai21labs/AI21-Jamba-1.5-Mini) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via JambaForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 180 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ai21labs_ai21_jamba_1_5_mini_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Scheduled Hybrid SSM +",
        "tooltip": "AI21 Jamba 1.5 Mini (ai21labs/AI21-Jamba-1.5-Mini) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via JambaForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 180 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "AI21 Jamba 1.5 Mini Live Walkthrough",
          "narration": "Traces AI21 Jamba 1.5 Mini across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ai21labs_ai21_jamba_1_5_.spotlight",
          "title": "AI21 Jamba 1.5 Mini: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on AI21 Jamba 1.5 Mini (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "AI21 Jamba 1.5 Mini",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ai21labs/Jamba-v0.1"
    ],
    "displayName": "Jamba-v0.1",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Jamba-v0.1 (ai21labs/Jamba-v0.1) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via JambaForCausalLM (32 layers, D=4096; 4,017 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ai21labs_jamba_v0_1_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 65536,
      "contextLength": 262144,
      "experts": 16,
      "activeExperts": 2
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 32 heads (8 KV)",
        "tooltip": "Jamba-v0.1 (ai21labs/Jamba-v0.1) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via JambaForCausalLM (32 layers, D=4096; 4,017 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Jamba-v0.1 Live Walkthrough",
          "narration": "Traces Jamba-v0.1 across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ai21labs_jamba_v0_1_arch.spotlight",
          "title": "Jamba-v0.1: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Jamba-v0.1 (D=4096).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Jamba-v0.1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ai4bharat/Airavata"
    ],
    "displayName": "Airavata",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Airavata (ai4bharat/Airavata) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 114 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ai4bharat_airavata_arch"
    }
  },
  {
    "repoIds": [
      "ai4bharat/indictrans2-en-indic-1B"
    ],
    "displayName": "indictrans2-en-indic-1B",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "indictrans2-en-indic-1B (ai4bharat/indictrans2-en-indic-1B) implements Sequence-to-Sequence Encoder-Decoder via IndicTransForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 51,370 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ai4bharat_indictrans2_en_indic_1b_arch"
    }
  },
  {
    "repoIds": [
      "ai4bharat/indictrans2-en-indic-dist-200M"
    ],
    "displayName": "IndicTrans2 EN-Indic 200M",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "IndicTrans2 EN-Indic 200M (ai4bharat/indictrans2-en-indic-dist-200M) implements Sequence-to-Sequence Encoder-Decoder via IndicTransForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 339,879 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "ai4bharat_indictrans2_en_indic_dist_200m_arch"
    }
  },
  {
    "repoIds": [
      "aisingapore/Llama-SEA-LION-v3-8B-IT"
    ],
    "displayName": "Llama-SEA-LION-v3-8B-IT",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-SEA-LION-v3-8B-IT (aisingapore/Llama-SEA-LION-v3-8B-IT) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 1,152 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "aisingapore_llama_sea_lion_v3_8b_it_arch",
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
      "albert/albert-base-v2"
    ],
    "displayName": "ALBERT",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "ALBERT (albert/albert-base-v2) implements Bidirectional Encoder (Post-LN / Classic) via AlbertForMaskedLM (12 layers, D=768; 500,370 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "albert_albert_base_v2_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30000,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "allenai/Llama-3.1-Tulu-3-70B"
    ],
    "displayName": "Tulu 3 70B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Tulu 3 70B (allenai/Llama-3.1-Tulu-3-70B) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 1,554 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "allenai_llama_3_1_tulu_3_70b_arch",
      "hidden": 8192,
      "layers": 80,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 28672,
      "vocab": 128264,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "allenai/OLMo-2-1124-13B-Instruct"
    ],
    "displayName": "OLMo 2 13B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OLMo 2 13B (allenai/OLMo-2-1124-13B-Instruct) implements Causal Dense LLM Decoder via Olmo2ForCausalLM (40 layers, D=5120; 12,664 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "allenai_olmo_2_1124_13b_instruct_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "kvHeads": 40,
      "intermediate": 13824,
      "vocab": 100352,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "allenai/OLMo-2-1124-7B-Instruct"
    ],
    "displayName": "OLMo 2 7B Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OLMo 2 7B Instruct (allenai/OLMo-2-1124-7B-Instruct) implements Causal Dense LLM Decoder via Olmo2ForCausalLM (32 layers, D=4096; 40,322 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "allenai_olmo_2_1124_7b_instruct_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 100352,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "allenai/OLMo-7B-hf"
    ],
    "displayName": "OLMo 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OLMo 7B (allenai/OLMo-7B-hf) implements Causal Dense LLM Decoder via OlmoForCausalLM (32 layers, D=4096; 3,929 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "allenai_olmo_7b_hf_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 50304,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "allenai/OLMo-7B"
    ],
    "displayName": "OLMo-7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OLMo-7B (allenai/OLMo-7B) implements Causal Dense LLM Decoder via OLMoForCausalLM (3 architectural stages, D=4096; 3,308 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "allenai_olmo_7b_arch",
      "hidden": 4096,
      "vocab": 50280
    }
  },
  {
    "repoIds": [
      "allenai/OLMoE-1B-7B-0924-Instruct"
    ],
    "displayName": "OLMoE 1B-7B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "OLMoE 1B-7B (allenai/OLMoE-1B-7B-0924-Instruct) implements Sparse Mixture-of-Experts LLM via OlmoeForCausalLM (16 layers, D=2048; 10,572 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "allenai_olmoe_1b_7b_0924_instruct_arch",
      "hidden": 2048,
      "layers": 16,
      "heads": 16,
      "kvHeads": 16,
      "intermediate": 1024,
      "vocab": 50304,
      "contextLength": 4096,
      "experts": 64,
      "activeExperts": 8
    }
  }
])
