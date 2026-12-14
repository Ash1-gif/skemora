import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "nomic-ai/nomic-embed-vision-v1.5"
    ],
    "displayName": "Nomic Embed Vision v1.5",
    "extendsSubFamily": "text.encoder_only_rope",
    "curatedSummary": "Nomic Embed Vision v1.5 (nomic-ai/nomic-embed-vision-v1.5) implements Bidirectional RoPE Encoder via NomicVisionModel (12 layers, D=768; 94,647 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nomic_ai_nomic_embed_vision_v1_5_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 2048
    }
  },
  {
    "repoIds": [
      "nvidia/AceReason-Nemotron-14B"
    ],
    "displayName": "AceReason-Nemotron-14B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "AceReason-Nemotron-14B (nvidia/AceReason-Nemotron-14B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (48 layers, D=5120; 961 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nvidia_acereason_nemotron_14b_arch",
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
      "nvidia/Llama-3.1-NemoGuard-8B-content-safety"
    ],
    "displayName": "Llama-3.1-NemoGuard-8B-content-safety",
    "extendsSubFamily": "text.vanilla_recurrent",
    "curatedSummary": "Llama-3.1-NemoGuard-8B-content-safety (nvidia/Llama-3.1-NemoGuard-8B-content-safety) implements Classical Elman Recurrent Neural Network (RNN) via Classical Elman Recurrent Neural (4 architectural stages, multi-stage latent tensor pipeline; 260 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nvidia_llama_3_1_nemoguard_8b_content_safety_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Classical Elman Recurrent",
        "tooltip": "Llama-3.1-NemoGuard-8B-content-safety (nvidia/Llama-3.1-NemoGuard-8B-content-safety) implements Classical Elman Recurrent Neural Network (RNN) via Classical Elman Recurrent Neural (4 architectural stages, multi-stage latent tensor pipeline; 260 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Llama-3.1-NemoGuard-8B-content-safety Live Walkthrough",
          "narration": "Traces Llama-3.1-NemoGuard-8B-content-safety across Classical Elman Recurrent Neural Network (RNN) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_llama_3_1_nemogua.spotlight",
          "title": "Llama-3.1-NemoGuard-8B-content-safety: Sequence Embedding / Vector Input Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_t = Embed(token_t) in R^{B x D_in}",
          "narration": "Embeds discrete sequence indices or scalar frames into dense vectors x_1 .. x_T. Configured on Llama-3.1-NemoGuard-8B-content-safety (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SEQ INPUT inside Classical Elman Recurrent Neural Network (RNN).",
          "contrastTag": "Llama-3.1-NemoGuard-8B-c",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/Llama-3.1-Nemotron-70B-Instruct-HF"
    ],
    "displayName": "Llama-3.1-Nemotron-70B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-3.1-Nemotron-70B (nvidia/Llama-3.1-Nemotron-70B-Instruct-HF) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 11,342 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nvidia_llama_3_1_nemotron_70b_instruct_hf_arch",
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
      "nvidia/Llama-3_1-Nemotron-Ultra-253B-v1"
    ],
    "displayName": "Llama-3_1-Nemotron-Ultra-253B-v1",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llama-3_1-Nemotron-Ultra-253B-v1 (nvidia/Llama-3_1-Nemotron-Ultra-253B-v1) implements Causal Dense LLM Decoder via DeciLMForCausalLM (162 layers, D=16384; 3,736 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nvidia_llama_3_1_nemotron_ultra_253b_v1_arch",
      "hidden": 16384,
      "layers": 162,
      "heads": 128,
      "vocab": 128256,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "nvidia/NV-Embed-v2"
    ],
    "displayName": "NV-Embed-v2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "NV-Embed-v2 (nvidia/NV-Embed-v2) implements Bidirectional Encoder (Post-LN / Classic) via NVEmbedModel (32 layers, D=4096; 222,318 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_nv_embed_v2_arch",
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
      "nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16"
    ],
    "displayName": "Nemotron 3 Nano 30B-A3B",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Nemotron 3 Nano 30B-A3B (nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (52 layers, D=2688; 406,320 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_nvidia_nemotron_3_nano_30b_a3b_bf16_arch",
      "hidden": 2688,
      "layers": 52,
      "heads": 32,
      "kvHeads": 2,
      "intermediate": 1856,
      "vocab": 131072,
      "contextLength": 262144,
      "experts": 128,
      "activeExperts": 6
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "52 layers / 32 heads (2 KV)",
        "tooltip": "Nemotron 3 Nano 30B-A3B (nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (52 layers, D=2688; 406,320 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Nemotron 3 Nano 30B-A3B Live Walkthrough",
          "narration": "Traces Nemotron 3 Nano 30B-A3B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (52 layers, D=2688)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_nvidia_nemotron_3.spotlight",
          "title": "Nemotron 3 Nano 30B-A3B: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Nemotron 3 Nano 30B-A3B (D=2688).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Nemotron 3 Nano 30B-A3B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-BF16"
    ],
    "displayName": "Nemotron 3 Super 120B-A12B",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Nemotron 3 Super 120B-A12B (nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-BF16) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (88 layers, D=4096; 740,336 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_nvidia_nemotron_3_super_120b_a12b_bf16_arch",
      "hidden": 4096,
      "layers": 88,
      "heads": 32,
      "kvHeads": 2,
      "intermediate": 2688,
      "vocab": 131072,
      "contextLength": 262144,
      "experts": 512,
      "activeExperts": 22
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "88 layers / 32 heads (2 KV)",
        "tooltip": "Nemotron 3 Super 120B-A12B (nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-BF16) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (88 layers, D=4096; 740,336 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Nemotron 3 Super 120B-A12B Live Walkthrough",
          "narration": "Traces Nemotron 3 Super 120B-A12B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (88 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_nvidia_nemotron_3.spotlight",
          "title": "Nemotron 3 Super 120B-A12B: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Nemotron 3 Super 120B-A12B (D=4096).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Nemotron 3 Super 120B-A1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-NVFP4"
    ],
    "displayName": "Nemotron 3 Ultra 550B-A55B",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Nemotron 3 Ultra 550B-A55B (nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-NVFP4) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (4 architectural stages, D=8192; 176,720 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_nvidia_nemotron_3_ultra_550b_a55b_nvfp4_arch",
      "hidden": 8192,
      "heads": 64,
      "kvHeads": 2,
      "intermediate": 5120,
      "vocab": 131072,
      "contextLength": 262144,
      "experts": 512,
      "activeExperts": 22
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Scheduled Hybrid SSM / 64 heads (2 KV)",
        "tooltip": "Nemotron 3 Ultra 550B-A55B (nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-NVFP4) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (4 architectural stages, D=8192; 176,720 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Nemotron 3 Ultra 550B-A55B Live Walkthrough",
          "narration": "Traces Nemotron 3 Ultra 550B-A55B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (4 architectural stages, D=8192)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_nvidia_nemotron_3.spotlight",
          "title": "Nemotron 3 Ultra 550B-A55B: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Nemotron 3 Ultra 550B-A55B (D=8192).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Nemotron 3 Ultra 550B-A5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-NVFP4"
    ],
    "displayName": "Nemotron 3.5 Lightning 30B-A3B",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Nemotron 3.5 Lightning 30B-A3B (nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-NVFP4) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (52 layers, D=2688; 688,504 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_nvidia_nemotron_3_5_lightning_30b_a3b_nvfp4_arch",
      "hidden": 2688,
      "layers": 52,
      "heads": 32,
      "kvHeads": 2,
      "intermediate": 1856,
      "vocab": 131072,
      "contextLength": 1048576,
      "experts": 128,
      "activeExperts": 6
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "52 layers / 32 heads (2 KV)",
        "tooltip": "Nemotron 3.5 Lightning 30B-A3B (nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-NVFP4) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (52 layers, D=2688; 688,504 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Nemotron 3.5 Lightning 30B-A3B Live Walkthrough",
          "narration": "Traces Nemotron 3.5 Lightning 30B-A3B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (52 layers, D=2688)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_nvidia_nemotron_3.spotlight",
          "title": "Nemotron 3.5 Lightning 30B-A3B: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Nemotron 3.5 Lightning 30B-A3B (D=2688).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Nemotron 3.5 Lightning 3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16"
    ],
    "displayName": "Dory1.0 4B",
    "extendsSubFamily": "text.looped_recurrent_depth",
    "curatedSummary": "Dory1.0 4B (nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16) implements Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) via DoryForCausalLM (72 layers, D=2560; 12,409 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nvidia_nvidia_nemotron_labs_dory1_0_4b_bf16_arch",
      "hidden": 2560,
      "layers": 72,
      "heads": 16,
      "kvHeads": 4,
      "intermediate": 7168,
      "vocab": 131072,
      "contextLength": 262144
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "72 layers / 16 heads (4 KV)",
        "tooltip": "Dory1.0 4B (nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16) implements Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) via DoryForCausalLM (72 layers, D=2560; 12,409 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Dory1.0 4B Live Walkthrough",
          "narration": "Traces Dory1.0 4B across Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) (72 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_nvidia_nemotron_l.spotlight",
          "title": "Dory1.0 4B: Token Embedding & Prelude Input Block",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "s_0 = PreludeLayers(E[x_ids])",
          "narration": "Encodes tokens through non-looped prelude Transformer layers to produce fixed input anchor s_0. Configured on Dory1.0 4B (D=2560).",
          "insightCallout": "Transforms activations along PRELUDE IN inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn).",
          "contrastTag": "Dory1.0 4B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/NVIDIA-Nemotron-Nano-9B-v2"
    ],
    "displayName": "NVIDIA-Nemotron-Nano-9B-v2",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "NVIDIA-Nemotron-Nano-9B-v2 (nvidia/NVIDIA-Nemotron-Nano-9B-v2) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (56 layers, D=4480; 276,962 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_nvidia_nemotron_nano_9b_v2_arch",
      "hidden": 4480,
      "layers": 56,
      "heads": 40,
      "kvHeads": 8,
      "intermediate": 15680,
      "vocab": 131072,
      "contextLength": 131072
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "56 layers / 40 heads (8 KV)",
        "tooltip": "NVIDIA-Nemotron-Nano-9B-v2 (nvidia/NVIDIA-Nemotron-Nano-9B-v2) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (56 layers, D=4480; 276,962 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NVIDIA-Nemotron-Nano-9B-v2 Live Walkthrough",
          "narration": "Traces NVIDIA-Nemotron-Nano-9B-v2 across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (56 layers, D=4480)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_nvidia_nemotron_n.spotlight",
          "title": "NVIDIA-Nemotron-Nano-9B-v2: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on NVIDIA-Nemotron-Nano-9B-v2 (D=4480).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "NVIDIA-Nemotron-Nano-9B-",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/Nemotron-H-8B-Base-8K"
    ],
    "displayName": "Nemotron-H 8B",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Nemotron-H 8B (nvidia/Nemotron-H-8B-Base-8K) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (52 layers, D=4096; 59,141 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nvidia_nemotron_h_8b_base_8k_arch",
      "hidden": 4096,
      "layers": 52,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 21504,
      "vocab": 131072,
      "contextLength": 8192
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "52 layers / 32 heads (8 KV)",
        "tooltip": "Nemotron-H 8B (nvidia/Nemotron-H-8B-Base-8K) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (52 layers, D=4096; 59,141 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Nemotron-H 8B Live Walkthrough",
          "narration": "Traces Nemotron-H 8B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (52 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_nemotron_h_8b_bas.spotlight",
          "title": "Nemotron-H 8B: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Nemotron-H 8B (D=4096).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Nemotron-H 8B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/OpenReasoning-Nemotron-32B"
    ],
    "displayName": "OpenReasoning-Nemotron-32B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OpenReasoning-Nemotron-32B (nvidia/OpenReasoning-Nemotron-32B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (64 layers, D=5120; 1,014 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nvidia_openreasoning_nemotron_32b_arch",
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
      "open-athena/Marin-Mochi-535B-A23B"
    ],
    "displayName": "Marin Mochi 535B-A23B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Marin Mochi 535B-A23B (open-athena/Marin-Mochi-535B-A23B) implements Sparse Mixture-of-Experts LLM via GrugMoeForCausalLM (48 layers, D=6144; 3,123 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "open_athena_marin_mochi_535b_a23b_arch",
      "hidden": 6144,
      "layers": 48,
      "heads": 48,
      "kvHeads": 12,
      "vocab": 128256,
      "contextLength": 65536,
      "experts": 384,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "open-r1/OpenR1-Distill-7B"
    ],
    "displayName": "OpenR1-Distill-7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OpenR1-Distill-7B (open-r1/OpenR1-Distill-7B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 245 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "open_r1_openr1_distill_7b_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "open-thoughts/OpenThinker-7B"
    ],
    "displayName": "OpenThinker-7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OpenThinker-7B (open-thoughts/OpenThinker-7B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 994 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "open_thoughts_openthinker_7b_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "openai/gpt-oss-120b"
    ],
    "displayName": "GPT-OSS 120B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "GPT-OSS 120B (openai/gpt-oss-120b) implements Sparse Mixture-of-Experts LLM via GptOssForCausalLM (36 layers, D=2880; 1,804,174 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "openai_gpt_oss_120b_arch",
      "hidden": 2880,
      "layers": 36,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 2880,
      "vocab": 201088,
      "contextLength": 131072,
      "experts": 128,
      "activeExperts": 4
    }
  },
  {
    "repoIds": [
      "openai/gpt-oss-20b"
    ],
    "displayName": "GPT-OSS 20B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "GPT-OSS 20B (openai/gpt-oss-20b) implements Sparse Mixture-of-Experts LLM via GptOssForCausalLM (24 layers, D=2880; 5,505,292 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "openai_gpt_oss_20b_arch",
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
      "openai-community/gpt2-large"
    ],
    "displayName": "gpt2-large",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "gpt2-large (openai-community/gpt2-large) implements Causal Dense LLM Decoder via GPT2LMHeadModel (36 layers, D=1280; 1,305,592 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "openai_community_gpt2_large_arch",
      "hidden": 1280,
      "layers": 36,
      "heads": 20,
      "vocab": 50257,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "openai-community/gpt2-medium"
    ],
    "displayName": "gpt2-medium",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "gpt2-medium (openai-community/gpt2-medium) implements Causal Dense LLM Decoder via GPT2LMHeadModel (24 layers, D=1024; 159,267 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "openai_community_gpt2_medium_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "vocab": 50257,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "openai-community/gpt2-xl"
    ],
    "displayName": "GPT-2 XL",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "GPT-2 XL (openai-community/gpt2-xl) implements Causal Dense LLM Decoder via GPT2LMHeadModel (48 layers, D=1600; 55,703 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "openai_community_gpt2_xl_arch",
      "hidden": 1600,
      "layers": 48,
      "heads": 25,
      "vocab": 50257,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "openai-community/gpt2"
    ],
    "displayName": "GPT-2",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "GPT-2 (openai-community/gpt2) implements Causal Dense LLM Decoder via GPT2LMHeadModel (12 layers, D=768; 31,202,507 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "openai_community_gpt2_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 50257,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "openai-community/openai-gpt"
    ],
    "displayName": "GPT-1",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "GPT-1 (openai-community/openai-gpt) implements Causal Dense LLM Decoder via OpenAIGPTLMHeadModel (12 layers, D=768; 40,254 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "openai_community_openai_gpt_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 40478,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "openai-community/roberta-base-openai-detector"
    ],
    "displayName": "roberta-base-openai-detector",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "roberta-base-openai-detector (openai-community/roberta-base-openai-detector) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForSequenceClassification (12 layers, D=768; 152,522 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "openai_community_roberta_base_openai_detector_arch",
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
      "openbmb/MiniCPM5-15B-A2.5B"
    ],
    "displayName": "MiniCPM5-15B-A2.5B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "MiniCPM5-15B-A2.5B (openbmb/MiniCPM5-15B-A2.5B) implements Sparse Mixture-of-Experts LLM via MiniCPM5MoEForCausalLM (28 layers, D=2048; 48,561 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "openbmb_minicpm5_15b_a2_5b_arch",
      "hidden": 2048,
      "layers": 28,
      "heads": 32,
      "kvHeads": 2,
      "intermediate": 8192,
      "vocab": 130560,
      "contextLength": 524288,
      "experts": 160,
      "activeExperts": 16
    }
  },
  {
    "repoIds": [
      "openchat/openchat-3.5-0106"
    ],
    "displayName": "OpenChat 3.5",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OpenChat 3.5 (openchat/openchat-3.5-0106) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 11,101 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "openchat_openchat_3_5_0106_arch",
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
      "openeurollm/prelude-base"
    ],
    "displayName": "OpenEuroLLM Prelude 9B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OpenEuroLLM Prelude 9B (openeurollm/prelude-base) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=4096; 8,275 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "openeurollm_prelude_base_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 262145,
      "contextLength": 262144
    }
  }
])
