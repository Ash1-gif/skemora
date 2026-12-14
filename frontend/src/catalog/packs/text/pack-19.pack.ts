import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "tencent/Hunyuan-A13B-Instruct"
    ],
    "displayName": "Hunyuan-A13B-Instruct",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Hunyuan-A13B-Instruct (tencent/Hunyuan-A13B-Instruct) implements Sparse Mixture-of-Experts LLM via HunYuanMoEV1ForCausalLM (32 layers, D=4096; 95,684 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "tencent_hunyuan_a13b_instruct_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 3072,
      "vocab": 128167,
      "contextLength": 32768,
      "experts": 64
    }
  },
  {
    "repoIds": [
      "tencent/Hy3-preview"
    ],
    "displayName": "Tencent Hy3-preview 295B-A21B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Tencent Hy3-preview 295B-A21B (tencent/Hy3-preview) implements Sparse Mixture-of-Experts LLM via HYV3ForCausalLM (80 layers, D=4096; 161,938 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "tencent_hy3_preview_arch",
      "hidden": 4096,
      "layers": 80,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 13312,
      "vocab": 120832,
      "contextLength": 262144,
      "experts": 192,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "tencent/Hy4-flash"
    ],
    "displayName": "Tencent Hy4-flash 220B-A12B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Tencent Hy4-flash 220B-A12B (tencent/Hy4-flash) implements Sparse Mixture-of-Experts LLM via HYV4FlashForConditionalGeneration (42 layers, D=3072; 29,012 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "tencent_hy4_flash_arch",
      "hidden": 3072,
      "layers": 42,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 13824,
      "vocab": 120832,
      "contextLength": 1048576,
      "experts": 512,
      "activeExperts": 16
    }
  },
  {
    "repoIds": [
      "tencent/Hy4-preview"
    ],
    "displayName": "Tencent Hy4-preview 770B-A49B",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "Tencent Hy4-preview 770B-A49B (tencent/Hy4-preview) implements Sparse Mixture-of-Experts LLM via HYV4ForCausalLM (78 layers, D=6144; 8,168 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tencent_hy4_preview_arch",
      "hidden": 6144,
      "layers": 78,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 18432,
      "vocab": 120832,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "tencent/Tencent-Hunyuan-Large"
    ],
    "displayName": "Hunyuan-Large",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Hunyuan-Large (tencent/Tencent-Hunyuan-Large) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 2,451 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tencent_tencent_hunyuan_large_arch"
    }
  },
  {
    "repoIds": [
      "thenlper/gte-base"
    ],
    "displayName": "gte-base",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "gte-base (thenlper/gte-base) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 169,589 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "thenlper_gte_base_arch",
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
      "thenlper/gte-large"
    ],
    "displayName": "gte-large",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "gte-large (thenlper/gte-large) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (24 layers, D=1024; 271,342 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "thenlper_gte_large_arch",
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
      "thinkingmachines/Inkling-2-Mini"
    ],
    "displayName": "Inkling 2 Mini",
    "extendsSubFamily": "text.looped_recurrent_depth",
    "curatedSummary": "Inkling 2 Mini (thinkingmachines/Inkling-2-Mini) implements Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) via Inkling2LoopForConditionalGeneration (24 layers, D=2304; 468,384 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "thinkingmachines_inkling_2_mini_arch",
      "hidden": 2304,
      "layers": 24,
      "heads": 24,
      "kvHeads": 8,
      "intermediate": 1152,
      "vocab": 201024,
      "contextLength": 1048576,
      "experts": 128,
      "activeExperts": 8
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 24 heads (8 KV)",
        "tooltip": "Inkling 2 Mini (thinkingmachines/Inkling-2-Mini) implements Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) via Inkling2LoopForConditionalGeneration (24 layers, D=2304; 468,384 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Inkling 2 Mini Live Walkthrough",
          "narration": "Traces Inkling 2 Mini across Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) (24 layers, D=2304)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "thinkingmachines_inkling.spotlight",
          "title": "Inkling 2 Mini: Token Embedding & Prelude Input Block",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "s_0 = PreludeLayers(E[x_ids])",
          "narration": "Encodes tokens through non-looped prelude Transformer layers to produce fixed input anchor s_0. Configured on Inkling 2 Mini (D=2304).",
          "insightCallout": "Transforms activations along PRELUDE IN inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn).",
          "contrastTag": "Inkling 2 Mini",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "thinkingmachines/Inkling-2-Small"
    ],
    "displayName": "Inkling 2 Small",
    "extendsSubFamily": "text.hybrid_linear_attention",
    "curatedSummary": "Inkling 2 Small (thinkingmachines/Inkling-2-Small) implements Hybrid Linear Attention + Causal GQA via Inkling2ForConditionalGeneration (48 layers, D=4608; 238,404 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "thinkingmachines_inkling_2_small_arch",
      "hidden": 4608,
      "layers": 48,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 2304,
      "vocab": 201024,
      "contextLength": 1048576,
      "experts": 384,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "tiiuae/Falcon-H1-7B-Instruct"
    ],
    "displayName": "Falcon-H1-7B-Instruct",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Falcon-H1-7B-Instruct (tiiuae/Falcon-H1-7B-Instruct) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via FalconH1ForCausalLM (44 layers, D=3072; 9,565 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tiiuae_falcon_h1_7b_instruct_arch",
      "hidden": 3072,
      "layers": 44,
      "heads": 12,
      "kvHeads": 2,
      "intermediate": 12288,
      "vocab": 130049,
      "contextLength": 262144
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "44 layers / 12 heads (2 KV)",
        "tooltip": "Falcon-H1-7B-Instruct (tiiuae/Falcon-H1-7B-Instruct) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via FalconH1ForCausalLM (44 layers, D=3072; 9,565 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Falcon-H1-7B-Instruct Live Walkthrough",
          "narration": "Traces Falcon-H1-7B-Instruct across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (44 layers, D=3072)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tiiuae_falcon_h1_7b_inst.spotlight",
          "title": "Falcon-H1-7B-Instruct: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Falcon-H1-7B-Instruct (D=3072).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Falcon-H1-7B-Instruct",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tiiuae/Falcon3-10B-Instruct"
    ],
    "displayName": "Falcon 3 10B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Falcon 3 10B (tiiuae/Falcon3-10B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (40 layers, D=3072; 8,297 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tiiuae_falcon3_10b_instruct_arch",
      "hidden": 3072,
      "layers": 40,
      "heads": 12,
      "kvHeads": 4,
      "intermediate": 23040,
      "vocab": 131072,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "tiiuae/Falcon3-7B-Instruct"
    ],
    "displayName": "Falcon3-7B-Instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Falcon3-7B-Instruct (tiiuae/Falcon3-7B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=3072; 16,866 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "tiiuae_falcon3_7b_instruct_arch",
      "hidden": 3072,
      "layers": 28,
      "heads": 12,
      "kvHeads": 4,
      "intermediate": 23040,
      "vocab": 131072,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "tiiuae/falcon-11B"
    ],
    "displayName": "Falcon 2 11B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Falcon 2 11B (tiiuae/falcon-11B) implements Causal Parallel-Block LLM via FalconForCausalLM (60 layers, D=4096; 5,737 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tiiuae_falcon_11b_arch",
      "hidden": 4096,
      "layers": 60,
      "heads": 32,
      "kvHeads": 8,
      "vocab": 65024,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "tiiuae/falcon-180B"
    ],
    "displayName": "Falcon-180B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Falcon-180B (tiiuae/falcon-180B) implements Causal Parallel-Block LLM via FalconForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 65 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "tiiuae_falcon_180b_arch"
    }
  },
  {
    "repoIds": [
      "tiiuae/falcon-40b-instruct"
    ],
    "displayName": "Falcon-40B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Falcon-40B (tiiuae/falcon-40b-instruct) implements Causal Parallel-Block LLM via FalconForCausalLM (60 layers, D=8192; 2,636 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tiiuae_falcon_40b_instruct_arch",
      "hidden": 8192,
      "layers": 60,
      "heads": 128,
      "kvHeads": 8,
      "vocab": 65024
    }
  },
  {
    "repoIds": [
      "tiiuae/falcon-40b"
    ],
    "displayName": "falcon-40b",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "falcon-40b (tiiuae/falcon-40b) implements Causal Parallel-Block LLM via FalconForCausalLM (60 layers, D=8192; 13,769 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tiiuae_falcon_40b_arch",
      "hidden": 8192,
      "layers": 60,
      "heads": 128,
      "kvHeads": 8,
      "vocab": 65024
    }
  },
  {
    "repoIds": [
      "tiiuae/falcon-7b-instruct"
    ],
    "displayName": "Falcon-7B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Falcon-7B (tiiuae/falcon-7b-instruct) implements Causal Parallel-Block LLM via FalconForCausalLM (32 layers, D=4544; 58,112 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "tiiuae_falcon_7b_instruct_arch",
      "hidden": 4544,
      "layers": 32,
      "heads": 71,
      "vocab": 65024
    }
  },
  {
    "repoIds": [
      "tiiuae/falcon-7b"
    ],
    "displayName": "falcon-7b",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "falcon-7b (tiiuae/falcon-7b) implements Causal Parallel-Block LLM via FalconForCausalLM (32 layers, D=4544; 135,393 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "tiiuae_falcon_7b_arch",
      "hidden": 4544,
      "layers": 32,
      "heads": 71,
      "vocab": 65024
    }
  },
  {
    "repoIds": [
      "togethercomputer/RedPajama-INCITE-7B-Chat"
    ],
    "displayName": "RedPajama-INCITE 7B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "RedPajama-INCITE 7B (togethercomputer/RedPajama-INCITE-7B-Chat) implements Causal Parallel-Block LLM via GPTNeoXForCausalLM (32 layers, D=4096; 771 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "togethercomputer_redpajama_incite_7b_chat_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "intermediate": 16384,
      "vocab": 50432,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "togethercomputer/StripedHyena-Nous-7B"
    ],
    "displayName": "StripedHyena-Nous-7B",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "StripedHyena-Nous-7B (togethercomputer/StripedHyena-Nous-7B) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via StripedHyenaModelForCausalLM (32 layers, D=4096; 240 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "togethercomputer_stripedhyena_nous_7b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "vocab": 32000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 32 heads",
        "tooltip": "StripedHyena-Nous-7B (togethercomputer/StripedHyena-Nous-7B) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via StripedHyenaModelForCausalLM (32 layers, D=4096; 240 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "StripedHyena-Nous-7B Live Walkthrough",
          "narration": "Traces StripedHyena-Nous-7B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "togethercomputer_striped.spotlight",
          "title": "StripedHyena-Nous-7B: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on StripedHyena-Nous-7B (D=4096).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "StripedHyena-Nous-7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "togethercomputer/evo-1-131k-base"
    ],
    "displayName": "Evo 1 131K",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Evo 1 131K (togethercomputer/evo-1-131k-base) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via StripedHyenaModelForCausalLM (32 layers, D=4096; 2,513 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "togethercomputer_evo_1_131k_base_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "vocab": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 32 heads",
        "tooltip": "Evo 1 131K (togethercomputer/evo-1-131k-base) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via StripedHyenaModelForCausalLM (32 layers, D=4096; 2,513 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Evo 1 131K Live Walkthrough",
          "narration": "Traces Evo 1 131K across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "togethercomputer_evo_1_1.spotlight",
          "title": "Evo 1 131K: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Evo 1 131K (D=4096).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Evo 1 131K",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "transfo-xl/transfo-xl-wt103"
    ],
    "displayName": "Transformer-XL",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Transformer-XL (transfo-xl/transfo-xl-wt103) implements Causal Dense LLM Decoder via TransfoXLLMHeadModel (18 layers, D=1024; 3,169 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "transfo_xl_transfo_xl_wt103_arch",
      "hidden": 1024,
      "layers": 18,
      "heads": 16,
      "vocab": 267735
    }
  },
  {
    "repoIds": [
      "unitary/toxic-bert"
    ],
    "displayName": "toxic-bert",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "toxic-bert (unitary/toxic-bert) implements Bidirectional Encoder (Post-LN / Classic) via BertForSequenceClassification (12 layers, D=768; 112,018 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "unitary_toxic_bert_arch",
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
      "unsloth/DeepSeek-R1-Distill-Qwen-7B-GGUF"
    ],
    "displayName": "DeepSeek-R1-Distill-Qwen-7B-GGUF",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "DeepSeek-R1-Distill-Qwen-7B-GGUF (unsloth/DeepSeek-R1-Distill-Qwen-7B-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 167,222 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "unsloth_deepseek_r1_distill_qwen_7b_gguf_arch"
    }
  },
  {
    "repoIds": [
      "unsloth/Llama-3.2-3B-Instruct-GGUF"
    ],
    "displayName": "Llama-3.2-3B-Instruct-GGUF",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-3.2-3B-Instruct-GGUF (unsloth/Llama-3.2-3B-Instruct-GGUF) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=3072; 68,985 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "unsloth_llama_3_2_3b_instruct_gguf_arch",
      "hidden": 3072,
      "layers": 28,
      "heads": 24,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 128256,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "unsloth/Meta-Llama-3.1-8B-bnb-4bit"
    ],
    "displayName": "Meta-Llama-3.1-8B-bnb-4bit",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Meta-Llama-3.1-8B-bnb-4bit (unsloth/Meta-Llama-3.1-8B-bnb-4bit) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 5,537 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "unsloth_meta_llama_3_1_8b_bnb_4bit_arch",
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
      "unsloth/Qwen3-30B-A3B-GGUF"
    ],
    "displayName": "Qwen3-30B-A3B-GGUF",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Qwen3-30B-A3B-GGUF (unsloth/Qwen3-30B-A3B-GGUF) implements Sparse Mixture-of-Experts LLM via Qwen3MoeForCausalLM (48 layers, D=2048; 205,402 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "unsloth_qwen3_30b_a3b_gguf_arch",
      "hidden": 2048,
      "layers": 48,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 6144,
      "vocab": 151936,
      "contextLength": 40960,
      "experts": 128,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "unsloth/Qwen3-8B-GGUF"
    ],
    "displayName": "Qwen3-8B-GGUF",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Qwen3-8B-GGUF (unsloth/Qwen3-8B-GGUF) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=4096; 239,977 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "unsloth_qwen3_8b_gguf_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 151936,
      "contextLength": 40960
    }
  }
])
