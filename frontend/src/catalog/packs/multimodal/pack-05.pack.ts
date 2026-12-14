import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "microsoft/trocr-base-handwritten"
    ],
    "displayName": "trocr-base-handwritten",
    "extendsSubFamily": "multimodal.vision_encoder_decoder",
    "curatedSummary": "trocr-base-handwritten (microsoft/trocr-base-handwritten) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via VisionEncoderDecoderModel (3 architectural stages, multi-stage latent tensor pipeline; 91,053 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_trocr_base_handwritten_arch"
    }
  },
  {
    "repoIds": [
      "microsoft/trocr-base-printed"
    ],
    "displayName": "TrOCR Base Printed",
    "extendsSubFamily": "multimodal.vision_encoder_decoder",
    "curatedSummary": "TrOCR Base Printed (microsoft/trocr-base-printed) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via VisionEncoderDecoderModel (3 architectural stages, multi-stage latent tensor pipeline; 249,166 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_trocr_base_printed_arch"
    }
  },
  {
    "repoIds": [
      "microsoft/trocr-large-printed"
    ],
    "displayName": "TrOCR Large Printed",
    "extendsSubFamily": "multimodal.vision_encoder_decoder",
    "curatedSummary": "TrOCR Large Printed (microsoft/trocr-large-printed) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via VisionEncoderDecoderModel (3 architectural stages, multi-stage latent tensor pipeline; 126,511 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_trocr_large_printed_arch"
    }
  },
  {
    "repoIds": [
      "mistral-experimental/pixtral-12b"
    ],
    "displayName": "Pixtral 12B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "Pixtral 12B (mistral-experimental/pixtral-12b) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via LlavaForConditionalGeneration (40 layers, D=5120; 95,175 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "mistral_experimental_pixtral_12b_arch",
      "hidden": 5120,
      "layers": 40,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 131072,
      "contextLength": 1024000,
      "resolution": "1024x1024"
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-Small-3.1-24B-Base-2503"
    ],
    "displayName": "Mistral Small 3.1 24B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Mistral Small 3.1 24B (mistralai/Mistral-Small-3.1-24B-Base-2503) implements Spatial-Merger / Pixel-Unshuffle VLM via Mistral3ForConditionalGeneration (40 layers, D=5120; 2,781 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "mistralai_mistral_small_3_1_24b_base_2503_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 32768,
      "vocab": 131072,
      "contextLength": 131072,
      "resolution": "1540x1540"
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-Small-3.1-24B-Instruct-2503"
    ],
    "displayName": "Mistral Small 3.1 24B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Mistral Small 3.1 24B (mistralai/Mistral-Small-3.1-24B-Instruct-2503) implements Spatial-Merger / Pixel-Unshuffle VLM via Mistral3ForConditionalGeneration (40 layers, D=5120; 186,640 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "mistralai_mistral_small_3_1_24b_instruct_2503_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 32768,
      "vocab": 131072,
      "contextLength": 131072,
      "resolution": "1540x1540"
    }
  },
  {
    "repoIds": [
      "mistralai/Mistral-Small-4-119B-2603"
    ],
    "displayName": "Mistral Small 4",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Mistral Small 4 (mistralai/Mistral-Small-4-119B-2603) implements Spatial-Merger / Pixel-Unshuffle VLM via Mistral3ForConditionalGeneration (36 layers, D=4096; 45,989 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "mistralai_mistral_small_4_119b_2603_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 12288,
      "vocab": 131072,
      "contextLength": 1048576,
      "experts": 128,
      "activeExperts": 4,
      "resolution": "1540x1540"
    }
  },
  {
    "repoIds": [
      "mistralai/Pixtral-12B-2409"
    ],
    "displayName": "Pixtral 12B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Pixtral 12B (mistralai/Pixtral-12B-2409) implements Spatial-Merger / Pixel-Unshuffle VLM via Spatial-Merger / Pixel-Unshuffle (3 architectural stages, multi-stage latent tensor pipeline; 9,481 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "mistralai_pixtral_12b_2409_arch"
    }
  },
  {
    "repoIds": [
      "mistralai/Pixtral-Large-Instruct-2411"
    ],
    "displayName": "Pixtral Large 124B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Pixtral Large 124B (mistralai/Pixtral-Large-Instruct-2411) implements Spatial-Merger / Pixel-Unshuffle VLM via Spatial-Merger / Pixel-Unshuffle (3 architectural stages, multi-stage latent tensor pipeline; 141 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "mistralai_pixtral_large_instruct_2411_arch"
    }
  },
  {
    "repoIds": [
      "mistralai/Voxtral-Mini-3B-2507"
    ],
    "displayName": "Mistral Voxtral Mini 3B",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "Mistral Voxtral Mini 3B (mistralai/Voxtral-Mini-3B-2507) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via VoxtralForConditionalGeneration (30 layers, D=3072; 640,558 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "mistralai_voxtral_mini_3b_2507_arch",
      "hidden": 3072,
      "layers": 30,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 131072,
      "contextLength": 131072
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "30 layers / 32 heads (8 KV)",
        "tooltip": "Mistral Voxtral Mini 3B (mistralai/Voxtral-Mini-3B-2507) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via VoxtralForConditionalGeneration (30 layers, D=3072; 640,558 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Mistral Voxtral Mini 3B Live Walkthrough",
          "narration": "Traces Mistral Voxtral Mini 3B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (30 layers, D=3072)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "mistralai_voxtral_mini_3.spotlight",
          "title": "Mistral Voxtral Mini 3B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Mistral Voxtral Mini 3B (D=3072).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "Mistral Voxtral Mini 3B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "mistralai/Voxtral-Small-24B-2507"
    ],
    "displayName": "Mistral Voxtral Small 24B",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "Mistral Voxtral Small 24B (mistralai/Voxtral-Small-24B-2507) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via VoxtralForConditionalGeneration (40 layers, D=5120; 7,376 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "mistralai_voxtral_small_24b_2507_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 32768,
      "vocab": 131072,
      "contextLength": 131072
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "40 layers / 32 heads (8 KV)",
        "tooltip": "Mistral Voxtral Small 24B (mistralai/Voxtral-Small-24B-2507) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via VoxtralForConditionalGeneration (40 layers, D=5120; 7,376 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Mistral Voxtral Small 24B Live Walkthrough",
          "narration": "Traces Mistral Voxtral Small 24B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (40 layers, D=5120)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "mistralai_voxtral_small_.spotlight",
          "title": "Mistral Voxtral Small 24B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Mistral Voxtral Small 24B (D=5120).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "Mistral Voxtral Small 24",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "moonshotai/Kimi-K2.5"
    ],
    "displayName": "Kimi K2.5",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Kimi K2.5 (moonshotai/Kimi-K2.5) implements Spatial-Merger / Pixel-Unshuffle VLM via KimiK25ForConditionalGeneration (61 layers, D=7168; 255,047 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "moonshotai_kimi_k2_5_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 18432,
      "vocab": 163840,
      "contextLength": 262144,
      "experts": 384,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "moonshotai/Kimi-K2.6"
    ],
    "displayName": "Kimi K2.6",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Kimi K2.6 (moonshotai/Kimi-K2.6) implements Spatial-Merger / Pixel-Unshuffle VLM via KimiK25ForConditionalGeneration (61 layers, D=7168; 124,735 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "moonshotai_kimi_k2_6_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 18432,
      "vocab": 163840,
      "contextLength": 262144,
      "experts": 384,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "moonshotai/Kimi-K2.7-Code"
    ],
    "displayName": "Kimi K2.7 Code",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Kimi K2.7 Code (moonshotai/Kimi-K2.7-Code) implements Spatial-Merger / Pixel-Unshuffle VLM via KimiK25ForConditionalGeneration (61 layers, D=7168; 114,157 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "moonshotai_kimi_k2_7_code_arch",
      "hidden": 7168,
      "layers": 61,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 18432,
      "vocab": 163840,
      "contextLength": 262144,
      "experts": 384,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "moonshotai/Kimi-VL-A3B-Instruct"
    ],
    "displayName": "Kimi-VL-A3B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Kimi-VL-A3B (moonshotai/Kimi-VL-A3B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via KimiVLForConditionalGeneration (27 layers, D=2048; 29,274 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "moonshotai_kimi_vl_a3b_instruct_arch",
      "hidden": 2048,
      "layers": 27,
      "heads": 16,
      "kvHeads": 16,
      "intermediate": 11264,
      "vocab": 163840,
      "contextLength": 131072,
      "experts": 64,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "mtgv/MobileVLM_V2-1.7B"
    ],
    "displayName": "MobileVLM V2",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "MobileVLM V2 (mtgv/MobileVLM_V2-1.7B) implements Spatial-Merger / Pixel-Unshuffle VLM via MobileLlamaForCausalLM (24 layers, D=2048; 146 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "mtgv_mobilevlm_v2_1_7b_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 16,
      "kvHeads": 16,
      "intermediate": 5632,
      "vocab": 32000,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "naver-clova-ix/donut-base"
    ],
    "displayName": "Donut",
    "extendsSubFamily": "multimodal.vision_encoder_decoder",
    "curatedSummary": "Donut (naver-clova-ix/donut-base) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via VisionEncoderDecoderModel (3 architectural stages, multi-stage latent tensor pipeline; 17,540 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "naver_clova_ix_donut_base_arch"
    }
  },
  {
    "repoIds": [
      "nvidia/Cosmos-Reason1-7B"
    ],
    "displayName": "NVIDIA Cosmos Reason1 7B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "NVIDIA Cosmos Reason1 7B (nvidia/Cosmos-Reason1-7B) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (28 layers, D=3584; 14,993 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nvidia_cosmos_reason1_7b_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 128000
    }
  },
  {
    "repoIds": [
      "nvidia/Cosmos3-Super-Text2Image"
    ],
    "displayName": "NVIDIA Cosmos3-Super-Text2Image",
    "extendsSubFamily": "multimodal.thinker_talker_omni",
    "curatedSummary": "NVIDIA Cosmos3-Super-Text2Image (nvidia/Cosmos3-Super-Text2Image) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Cosmos3ForConditionalGeneration (64 layers, D=5120; 1,892 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nvidia_cosmos3_super_text2image_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 25600,
      "vocab": 151936,
      "contextLength": 262144
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "64 layers / 64 heads (8 KV)",
        "tooltip": "NVIDIA Cosmos3-Super-Text2Image (nvidia/Cosmos3-Super-Text2Image) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Cosmos3ForConditionalGeneration (64 layers, D=5120; 1,892 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NVIDIA Cosmos3-Super-Text2Image Live Walkthrough",
          "narration": "Traces NVIDIA Cosmos3-Super-Text2Image across Thinker-Talker Omni Multimodal System (Qwen-Omni) (64 layers, D=5120)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_cosmos3_super_tex.spotlight",
          "title": "NVIDIA Cosmos3-Super-Text2Image: NaViT / Dynamic Vision + Video Frame Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Merger(ViT(images_or_video))",
          "narration": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on NVIDIA Cosmos3-Super-Text2Image (D=5120).",
          "insightCallout": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni).",
          "contrastTag": "NVIDIA Cosmos3-Super-Tex",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-NVFP4"
    ],
    "displayName": "Nemotron 3.5 Super VL 120B-A12B",
    "extendsSubFamily": "multimodal.thinker_talker_omni",
    "curatedSummary": "Nemotron 3.5 Super VL 120B-A12B (nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-NVFP4) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via NemotronH_Omni_Reasoning_V3 (32 layers, D=1280; 105,505 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nvidia_nvidia_nemotron_3_5_super_vl_120b_a12b_nvfp4_arch",
      "hidden": 1280,
      "layers": 32,
      "heads": 16,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 16 heads",
        "tooltip": "Nemotron 3.5 Super VL 120B-A12B (nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-NVFP4) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via NemotronH_Omni_Reasoning_V3 (32 layers, D=1280; 105,505 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Nemotron 3.5 Super VL 120B-A12B Live Walkthrough",
          "narration": "Traces Nemotron 3.5 Super VL 120B-A12B across Thinker-Talker Omni Multimodal System (Qwen-Omni) (32 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_nvidia_nemotron_3.spotlight",
          "title": "Nemotron 3.5 Super VL 120B-A12B: NaViT / Dynamic Vision + Video Frame Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Merger(ViT(images_or_video))",
          "narration": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on Nemotron 3.5 Super VL 120B-A12B (D=1280).",
          "insightCallout": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni).",
          "contrastTag": "Nemotron 3.5 Super VL 12",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/personaplex-7b-v1"
    ],
    "displayName": "PersonaPlex 7B v1",
    "extendsSubFamily": "multimodal.thinker_talker_omni",
    "curatedSummary": "PersonaPlex 7B v1 (nvidia/personaplex-7b-v1) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Thinker-Talker Omni Multimodal (5 architectural stages, multi-stage latent tensor pipeline; 327,578 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_personaplex_7b_v1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Thinker-Talker Omni",
        "tooltip": "PersonaPlex 7B v1 (nvidia/personaplex-7b-v1) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Thinker-Talker Omni Multimodal (5 architectural stages, multi-stage latent tensor pipeline; 327,578 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "PersonaPlex 7B v1 Live Walkthrough",
          "narration": "Traces PersonaPlex 7B v1 across Thinker-Talker Omni Multimodal System (Qwen-Omni) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_personaplex_7b_v1.spotlight",
          "title": "PersonaPlex 7B v1: NaViT / Dynamic Vision + Video Frame Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Merger(ViT(images_or_video))",
          "narration": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on PersonaPlex 7B v1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni).",
          "contrastTag": "PersonaPlex 7B v1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nyu-visionx/cambrian-8b"
    ],
    "displayName": "Cambrian-1 8B",
    "extendsSubFamily": "multimodal.multi_vision_backbone",
    "curatedSummary": "Cambrian-1 8B (nyu-visionx/cambrian-8b) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via CambrianLlamaForCausalLM (32 layers, D=4096; 156 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nyu_visionx_cambrian_8b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 128256,
      "contextLength": 8192
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 32 heads (8 KV)",
        "tooltip": "Cambrian-1 8B (nyu-visionx/cambrian-8b) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via CambrianLlamaForCausalLM (32 layers, D=4096; 156 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Cambrian-1 8B Live Walkthrough",
          "narration": "Traces Cambrian-1 8B across Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nyu_visionx_cambrian_8b_.spotlight",
          "title": "Cambrian-1 8B: Semantic ViT Tower (SigLIP / CLIP High-Level Semantics)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_sem = SigLIP_ViT(Resize_384(I))",
          "narration": "Extracts global object semantics, OCR concepts, and world-knowledge alignment from coarse visual patches. Configured on Cambrian-1 8B (D=4096).",
          "insightCallout": "Transforms activations along SEMANTIC VIT inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2).",
          "contrastTag": "Cambrian-1 8B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/clip-vit-base-patch16"
    ],
    "displayName": "clip-vit-base-patch16",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "clip-vit-base-patch16 (openai/clip-vit-base-patch16) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (12 layers, D=512; 1,521,007 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "openai_clip_vit_base_patch16_arch",
      "hidden": 512,
      "layers": 12,
      "heads": 8,
      "intermediate": 2048,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 8 heads",
        "tooltip": "clip-vit-base-patch16 (openai/clip-vit-base-patch16) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (12 layers, D=512; 1,521,007 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "clip-vit-base-patch16 Live Walkthrough",
          "narration": "Traces clip-vit-base-patch16 across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (12 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_clip_vit_base_pat.spotlight",
          "title": "clip-vit-base-patch16: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on clip-vit-base-patch16 (D=512).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "clip-vit-base-patch16",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/clip-vit-base-patch32"
    ],
    "displayName": "CLIP ViT-B/32",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "CLIP ViT-B/32 (openai/clip-vit-base-patch32) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (12 layers, D=512; 15,765,866 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "openai_clip_vit_base_patch32_arch",
      "hidden": 512,
      "layers": 12,
      "heads": 8,
      "intermediate": 2048,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 8 heads",
        "tooltip": "CLIP ViT-B/32 (openai/clip-vit-base-patch32) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (12 layers, D=512; 15,765,866 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CLIP ViT-B/32 Live Walkthrough",
          "narration": "Traces CLIP ViT-B/32 across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (12 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_clip_vit_base_pat.spotlight",
          "title": "CLIP ViT-B/32: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on CLIP ViT-B/32 (D=512).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "CLIP ViT-B/32",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/clip-vit-large-patch14"
    ],
    "displayName": "CLIP ViT-L/14",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "CLIP ViT-L/14 (openai/clip-vit-large-patch14) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (12 layers, D=768; 5,458,653 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "openai_clip_vit_large_patch14_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "CLIP ViT-L/14 (openai/clip-vit-large-patch14) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (12 layers, D=768; 5,458,653 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CLIP ViT-L/14 Live Walkthrough",
          "narration": "Traces CLIP ViT-L/14 across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_clip_vit_large_pa.spotlight",
          "title": "CLIP ViT-L/14: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on CLIP ViT-L/14 (D=768).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "CLIP ViT-L/14",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openbmb/MiniCPM-V-2_6"
    ],
    "displayName": "MiniCPM-V 2.6",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "MiniCPM-V 2.6 (openbmb/MiniCPM-V-2_6) implements Spatial-Merger / Pixel-Unshuffle VLM via MiniCPMV (3 architectural stages, multi-stage latent tensor pipeline; 17,835 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "openbmb_minicpm_v_2_6_arch"
    }
  },
  {
    "repoIds": [
      "openbmb/MiniCPM-o-2_6"
    ],
    "displayName": "MiniCPM-o 2.6",
    "extendsSubFamily": "multimodal.thinker_talker_omni",
    "curatedSummary": "MiniCPM-o 2.6 (openbmb/MiniCPM-o-2_6) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via MiniCPMO (28 layers, D=3584; 40,076 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "openbmb_minicpm_o_2_6_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 151700,
      "contextLength": 32768,
      "resolution": "448x448"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 28 heads (4 KV)",
        "tooltip": "MiniCPM-o 2.6 (openbmb/MiniCPM-o-2_6) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via MiniCPMO (28 layers, D=3584; 40,076 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MiniCPM-o 2.6 Live Walkthrough",
          "narration": "Traces MiniCPM-o 2.6 across Thinker-Talker Omni Multimodal System (Qwen-Omni) (28 layers, D=3584)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openbmb_minicpm_o_2_6_ar.spotlight",
          "title": "MiniCPM-o 2.6: NaViT / Dynamic Vision + Video Frame Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Merger(ViT(images_or_video))",
          "narration": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on MiniCPM-o 2.6 (D=3584).",
          "insightCallout": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni).",
          "contrastTag": "MiniCPM-o 2.6",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openbmb/MiniCPM-o-4_5"
    ],
    "displayName": "MiniCPM-o 4.5",
    "extendsSubFamily": "multimodal.thinker_talker_omni",
    "curatedSummary": "MiniCPM-o 4.5 (openbmb/MiniCPM-o-4_5) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via MiniCPMO (36 layers, D=4096; 139,990 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "openbmb_minicpm_o_4_5_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 151748,
      "contextLength": 40960,
      "resolution": "448x448"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "36 layers / 32 heads (8 KV)",
        "tooltip": "MiniCPM-o 4.5 (openbmb/MiniCPM-o-4_5) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via MiniCPMO (36 layers, D=4096; 139,990 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MiniCPM-o 4.5 Live Walkthrough",
          "narration": "Traces MiniCPM-o 4.5 across Thinker-Talker Omni Multimodal System (Qwen-Omni) (36 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openbmb_minicpm_o_4_5_ar.spotlight",
          "title": "MiniCPM-o 4.5: NaViT / Dynamic Vision + Video Frame Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Merger(ViT(images_or_video))",
          "narration": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on MiniCPM-o 4.5 (D=4096).",
          "insightCallout": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni).",
          "contrastTag": "MiniCPM-o 4.5",
          "importance": 3
        }
      }
    ]
  }
])
