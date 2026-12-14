import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "Qwen/Qwen2.5-VL-3B-Instruct"
    ],
    "displayName": "Qwen2.5-VL-3B-Instruct",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Qwen2.5-VL-3B-Instruct (Qwen/Qwen2.5-VL-3B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (36 layers, D=2048; 1,943,754 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen2_5_vl_3b_instruct_arch",
      "hidden": 2048,
      "layers": 36,
      "heads": 16,
      "kvHeads": 2,
      "intermediate": 11008,
      "vocab": 151936,
      "contextLength": 128000
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-VL-72B-Instruct"
    ],
    "displayName": "Qwen2.5-VL 72B Instruct",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Qwen2.5-VL 72B Instruct (Qwen/Qwen2.5-VL-72B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (80 layers, D=8192; 17,899 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen2_5_vl_72b_instruct_arch",
      "hidden": 8192,
      "layers": 80,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 29568,
      "vocab": 152064,
      "contextLength": 128000
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-VL-7B-Instruct"
    ],
    "displayName": "Qwen2.5-VL 7B Instruct",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Qwen2.5-VL 7B Instruct (Qwen/Qwen2.5-VL-7B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (28 layers, D=3584; 3,001,645 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen2_5_vl_7b_instruct_arch",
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
      "Qwen/Qwen3-ASR-0.6B"
    ],
    "displayName": "Qwen3-ASR 0.6B",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "Qwen3-ASR 0.6B (Qwen/Qwen3-ASR-0.6B) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Qwen3ASRForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 247,445 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen3_asr_0_6b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio-Language Model",
        "tooltip": "Qwen3-ASR 0.6B (Qwen/Qwen3-ASR-0.6B) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Qwen3ASRForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 247,445 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen3-ASR 0.6B Live Walkthrough",
          "narration": "Traces Qwen3-ASR 0.6B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen3_asr_0_6b_arch.spotlight",
          "title": "Qwen3-ASR 0.6B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Qwen3-ASR 0.6B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "Qwen3-ASR 0.6B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen3-ASR-1.7B"
    ],
    "displayName": "Qwen3-ASR 1.7B",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "Qwen3-ASR 1.7B (Qwen/Qwen3-ASR-1.7B) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Qwen3ASRForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 2,081,954 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_asr_1_7b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio-Language Model",
        "tooltip": "Qwen3-ASR 1.7B (Qwen/Qwen3-ASR-1.7B) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Qwen3ASRForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 2,081,954 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen3-ASR 1.7B Live Walkthrough",
          "narration": "Traces Qwen3-ASR 1.7B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen3_asr_1_7b_arch.spotlight",
          "title": "Qwen3-ASR 1.7B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Qwen3-ASR 1.7B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "Qwen3-ASR 1.7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen3-ForcedAligner-0.6B"
    ],
    "displayName": "Qwen3-ForcedAligner 0.6B",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "Qwen3-ForcedAligner 0.6B (Qwen/Qwen3-ForcedAligner-0.6B) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Qwen3ASRForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 403,930 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen3_forcedaligner_0_6b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio-Language Model",
        "tooltip": "Qwen3-ForcedAligner 0.6B (Qwen/Qwen3-ForcedAligner-0.6B) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Qwen3ASRForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 403,930 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen3-ForcedAligner 0.6B Live Walkthrough",
          "narration": "Traces Qwen3-ForcedAligner 0.6B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen3_forcedaligner.spotlight",
          "title": "Qwen3-ForcedAligner 0.6B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Qwen3-ForcedAligner 0.6B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "Qwen3-ForcedAligner 0.6B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen3-Omni-30B-A3B-Instruct"
    ],
    "displayName": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker)",
    "extendsSubFamily": "multimodal.thinker_talker_omni",
    "curatedSummary": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) (Qwen/Qwen3-Omni-30B-A3B-Instruct) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Qwen3OmniMoeForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 285,054 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen3_omni_30b_a3b_instruct_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Thinker-Talker Omni",
        "tooltip": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) (Qwen/Qwen3-Omni-30B-A3B-Instruct) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Qwen3OmniMoeForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 285,054 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) Live Walkthrough",
          "narration": "Traces Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) across Thinker-Talker Omni Multimodal System (Qwen-Omni) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen3_omni_30b_a3b_.spotlight",
          "title": "Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker): NaViT / Dynamic Vision + Video Frame Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Merger(ViT(images_or_video))",
          "narration": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on Qwen2.5-Omni / Qwen3-Omni (Thinker-Talker) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni).",
          "contrastTag": "Qwen2.5-Omni / Qwen3-Omn",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen3-VL-235B-A22B-Instruct"
    ],
    "displayName": "Qwen3-VL-235B-A22B-Instruct",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Qwen3-VL-235B-A22B-Instruct (Qwen/Qwen3-VL-235B-A22B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen3VLMoeForConditionalGeneration (94 layers, D=4096; 186,603 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen3_vl_235b_a22b_instruct_arch",
      "hidden": 4096,
      "layers": 94,
      "heads": 64,
      "kvHeads": 4,
      "intermediate": 12288,
      "vocab": 151936,
      "contextLength": 262144,
      "experts": 128,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-VL-32B-Instruct"
    ],
    "displayName": "Qwen3-VL 32B Instruct",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Qwen3-VL 32B Instruct (Qwen/Qwen3-VL-32B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen3VLForConditionalGeneration (64 layers, D=5120; 145,127 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen3_vl_32b_instruct_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 25600,
      "vocab": 151936,
      "contextLength": 262144
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen3-VL-8B-Instruct"
    ],
    "displayName": "Qwen3-VL 8B Instruct",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Qwen3-VL 8B Instruct (Qwen/Qwen3-VL-8B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen3VLForConditionalGeneration (36 layers, D=4096; 3,084,933 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen3_vl_8b_instruct_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 151936,
      "contextLength": 262144
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen4-35B-A3B"
    ],
    "displayName": "Qwen4 35B-A3B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Qwen4 35B-A3B (Qwen/Qwen4-35B-A3B) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen4MoeForConditionalGeneration (40 layers, D=2048; 290,818 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen4_35b_a3b_arch",
      "hidden": 2048,
      "layers": 40,
      "heads": 16,
      "kvHeads": 2,
      "intermediate": 4304,
      "vocab": 248320,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "SHSLab/Step-5-Preview-BF16"
    ],
    "displayName": "Step-5 Preview 600B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Step-5 Preview 600B (SHSLab/Step-5-Preview-BF16) implements Spatial-Merger / Pixel-Unshuffle VLM via MMGPTStepRoboticsForCausalLM (92 layers, D=4096; 110 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "shslab_step_5_preview_bf16_arch",
      "hidden": 4096,
      "layers": 92,
      "heads": 64,
      "intermediate": 13824,
      "vocab": 128896,
      "contextLength": 1048576,
      "experts": 352,
      "activeExperts": 8,
      "resolution": "728x728"
    }
  },
  {
    "repoIds": [
      "Salesforce/blip-image-captioning-base"
    ],
    "displayName": "blip-image-captioning-base",
    "extendsSubFamily": "multimodal.qformer_bridge",
    "curatedSummary": "blip-image-captioning-base (Salesforce/blip-image-captioning-base) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via BlipForConditionalGeneration (12 layers, D=768; 857,185 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "salesforce_blip_image_captioning_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30524,
      "contextLength": 512,
      "resolution": "384x384"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "blip-image-captioning-base (Salesforce/blip-image-captioning-base) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via BlipForConditionalGeneration (12 layers, D=768; 857,185 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "blip-image-captioning-base Live Walkthrough",
          "narration": "Traces blip-image-captioning-base across Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "salesforce_blip_image_ca.spotlight",
          "title": "blip-image-captioning-base: Frozen ViT Patch Stem & Position Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_0 = PatchConv(Image) + PosEmbed",
          "narration": "Splits input image into visual patches for the frozen pretrained vision encoder. Configured on blip-image-captioning-base (D=768).",
          "insightCallout": "Transforms activations along VIT PATCH STEM inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP).",
          "contrastTag": "blip-image-captioning-ba",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Salesforce/blip-image-captioning-large"
    ],
    "displayName": "BLIP",
    "extendsSubFamily": "multimodal.qformer_bridge",
    "curatedSummary": "BLIP (Salesforce/blip-image-captioning-large) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via BlipForConditionalGeneration (12 layers, D=768; 365,307 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "salesforce_blip_image_captioning_large_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30524,
      "contextLength": 512,
      "resolution": "384x384"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "BLIP (Salesforce/blip-image-captioning-large) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via BlipForConditionalGeneration (12 layers, D=768; 365,307 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BLIP Live Walkthrough",
          "narration": "Traces BLIP across Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "salesforce_blip_image_ca.spotlight",
          "title": "BLIP: Frozen ViT Patch Stem & Position Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_0 = PatchConv(Image) + PosEmbed",
          "narration": "Splits input image into visual patches for the frozen pretrained vision encoder. Configured on BLIP (D=768).",
          "insightCallout": "Transforms activations along VIT PATCH STEM inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP).",
          "contrastTag": "BLIP",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Salesforce/blip-vqa-base"
    ],
    "displayName": "BLIP / ViLT (Classic VQA Fusion)",
    "extendsSubFamily": "multimodal.qformer_bridge",
    "curatedSummary": "BLIP / ViLT (Classic VQA Fusion) (Salesforce/blip-vqa-base) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via BlipForQuestionAnswering (12 layers, D=768; 414,321 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "salesforce_blip_vqa_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30524,
      "contextLength": 512,
      "resolution": "384x384"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "BLIP / ViLT (Classic VQA Fusion) (Salesforce/blip-vqa-base) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via BlipForQuestionAnswering (12 layers, D=768; 414,321 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BLIP / ViLT (Classic VQA Fusion) Live Walkthrough",
          "narration": "Traces BLIP / ViLT (Classic VQA Fusion) across Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "salesforce_blip_vqa_base.spotlight",
          "title": "BLIP / ViLT (Classic VQA Fusion): Frozen ViT Patch Stem & Position Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_0 = PatchConv(Image) + PosEmbed",
          "narration": "Splits input image into visual patches for the frozen pretrained vision encoder. Configured on BLIP / ViLT (Classic VQA Fusion) (D=768).",
          "insightCallout": "Transforms activations along VIT PATCH STEM inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP).",
          "contrastTag": "BLIP / ViLT (Classic VQA",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Salesforce/blip2-opt-2.7b"
    ],
    "displayName": "BLIP-2 OPT-2.7B",
    "extendsSubFamily": "multimodal.qformer_bridge",
    "curatedSummary": "BLIP-2 OPT-2.7B (Salesforce/blip2-opt-2.7b) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via Blip2ForConditionalGeneration (32 layers, D=2560; 132,315 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "salesforce_blip2_opt_2_7b_arch",
      "hidden": 2560,
      "layers": 32,
      "heads": 32,
      "intermediate": 10240,
      "vocab": 50304
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 32 heads",
        "tooltip": "BLIP-2 OPT-2.7B (Salesforce/blip2-opt-2.7b) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via Blip2ForConditionalGeneration (32 layers, D=2560; 132,315 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BLIP-2 OPT-2.7B Live Walkthrough",
          "narration": "Traces BLIP-2 OPT-2.7B across Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) (32 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "salesforce_blip2_opt_2_7.spotlight",
          "title": "BLIP-2 OPT-2.7B: Frozen ViT Patch Stem & Position Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_0 = PatchConv(Image) + PosEmbed",
          "narration": "Splits input image into visual patches for the frozen pretrained vision encoder. Configured on BLIP-2 OPT-2.7B (D=2560).",
          "insightCallout": "Transforms activations along VIT PATCH STEM inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP).",
          "contrastTag": "BLIP-2 OPT-2.7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Salesforce/instructblip-vicuna-7b"
    ],
    "displayName": "InstructBLIP",
    "extendsSubFamily": "multimodal.qformer_bridge",
    "curatedSummary": "InstructBLIP (Salesforce/instructblip-vicuna-7b) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via InstructBlipForConditionalGeneration (32 layers, D=4096; 3,317 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "salesforce_instructblip_vicuna_7b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 32064
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 32 heads (32 KV)",
        "tooltip": "InstructBLIP (Salesforce/instructblip-vicuna-7b) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via InstructBlipForConditionalGeneration (32 layers, D=4096; 3,317 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "InstructBLIP Live Walkthrough",
          "narration": "Traces InstructBLIP across Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "salesforce_instructblip_.spotlight",
          "title": "InstructBLIP: Frozen ViT Patch Stem & Position Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_0 = PatchConv(Image) + PosEmbed",
          "narration": "Splits input image into visual patches for the frozen pretrained vision encoder. Configured on InstructBLIP (D=4096).",
          "insightCallout": "Transforms activations along VIT PATCH STEM inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP).",
          "contrastTag": "InstructBLIP",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "THUDM/GLM-4.1V-9B-Thinking"
    ],
    "displayName": "GLM-4.1V-9B-Thinking",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "GLM-4.1V-9B-Thinking (THUDM/GLM-4.1V-9B-Thinking) implements Spatial-Merger / Pixel-Unshuffle VLM via Glm4vForConditionalGeneration (40 layers, D=4096; 34,097 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "thudm_glm_4_1v_9b_thinking_arch",
      "hidden": 4096,
      "layers": 40,
      "heads": 32,
      "kvHeads": 2,
      "intermediate": 13696,
      "vocab": 151552,
      "contextLength": 65536,
      "resolution": "336x336"
    }
  },
  {
    "repoIds": [
      "THUDM/cogvlm2-llama3-chat-19B"
    ],
    "displayName": "cogvlm2-llama3-chat-19B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "cogvlm2-llama3-chat-19B (THUDM/cogvlm2-llama3-chat-19B) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via CogVLMForCausalLM (32 layers, D=4096; 6,813 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "thudm_cogvlm2_llama3_chat_19b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "intermediate": 14336,
      "vocab": 128256,
      "contextLength": 8192,
      "resolution": "1344x1344"
    }
  },
  {
    "repoIds": [
      "VITA-MLLM/Freeze-Omni"
    ],
    "displayName": "Freeze-Omni",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "Freeze-Omni (VITA-MLLM/Freeze-Omni) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Audio-Language Model (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "vita_mllm_freeze_omni_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio-Language Model",
        "tooltip": "Freeze-Omni (VITA-MLLM/Freeze-Omni) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Audio-Language Model (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Freeze-Omni Live Walkthrough",
          "narration": "Traces Freeze-Omni across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "vita_mllm_freeze_omni_ar.spotlight",
          "title": "Freeze-Omni: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Freeze-Omni (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "Freeze-Omni",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "adept/fuyu-8b"
    ],
    "displayName": "fuyu-8b",
    "extendsSubFamily": "multimodal.encoder_free_vlm",
    "curatedSummary": "fuyu-8b (adept/fuyu-8b) implements ViT-Free Linear-Patch Decoder VLM (Fuyu-8B) via FuyuForCausalLM (36 layers, D=4096; 10,625 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "adept_fuyu_8b_arch",
      "hidden": 4096,
      "layers": 36,
      "heads": 64,
      "intermediate": 16384,
      "vocab": 262144,
      "contextLength": 16384,
      "resolution": "300x300"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "36 layers / 64 heads",
        "tooltip": "fuyu-8b (adept/fuyu-8b) implements ViT-Free Linear-Patch Decoder VLM (Fuyu-8B) via FuyuForCausalLM (36 layers, D=4096; 10,625 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "fuyu-8b Live Walkthrough",
          "narration": "Traces fuyu-8b across ViT-Free Linear-Patch Decoder VLM (Fuyu-8B) (36 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "adept_fuyu_8b_arch.spotlight",
          "title": "fuyu-8b: Raw 30x30 RGB Raster Patch Linear Projection (Zero ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_img = Linear(Flatten_30x30x3(RawImage))",
          "narration": "Directly projects raw pixel patches through ONE learned linear layer without any Vision Transformer, ResNet, or ViT stem. Configured on fuyu-8b (D=4096).",
          "insightCallout": "Transforms activations along RAW PIXEL PROJ inside ViT-Free Linear-Patch Decoder VLM (Fuyu-8B).",
          "contrastTag": "fuyu-8b",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "allenai/Molmo-7B-D-0924"
    ],
    "displayName": "Molmo 7B-D",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Molmo 7B-D (allenai/Molmo-7B-D-0924) implements Spatial-Merger / Pixel-Unshuffle VLM via MolmoForCausalLM (28 layers, D=3584; 14,424 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "allenai_molmo_7b_d_0924_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 37888,
      "vocab": 152064,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "allenai/Molmo-7B-O-0924"
    ],
    "displayName": "Molmo 7B-O",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Molmo 7B-O (allenai/Molmo-7B-O-0924) implements Spatial-Merger / Pixel-Unshuffle VLM via MolmoForCausalLM (32 layers, D=4096; 1,596 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "allenai_molmo_7b_o_0924_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "intermediate": 22016,
      "vocab": 100278,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "allenai/olmOCR-7B-0225-preview"
    ],
    "displayName": "OlmOCR 7B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "OlmOCR 7B (allenai/olmOCR-7B-0225-preview) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2VLForConditionalGeneration (28 layers, D=3584; 2,745 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "allenai_olmocr_7b_0225_preview_arch",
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
      "allenai/olmOCR-7B-0725"
    ],
    "displayName": "olmOCR-7B-0725",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "olmOCR-7B-0725 (allenai/olmOCR-7B-0725) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (28 layers, D=3584; 740 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "allenai_olmocr_7b_0725_arch",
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
      "apple/FastVLM-0.5B"
    ],
    "displayName": "Apple FastVLM-0.5B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Apple FastVLM-0.5B (apple/FastVLM-0.5B) implements Spatial-Merger / Pixel-Unshuffle VLM via LlavaQwen2ForCausalLM (24 layers, D=896; 23,526 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "apple_fastvlm_0_5b_arch",
      "hidden": 896,
      "layers": 24,
      "heads": 14,
      "kvHeads": 2,
      "intermediate": 4864,
      "vocab": 151936,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "baidu/Unlimited-OCR"
    ],
    "displayName": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower)",
    "extendsSubFamily": "multimodal.multi_vision_backbone",
    "curatedSummary": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) (baidu/Unlimited-OCR) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via UnlimitedOCRForCausalLM (12 layers, D=1280; 3,907,073 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "baidu_unlimited_ocr_arch",
      "hidden": 1280,
      "layers": 12,
      "heads": 10,
      "kvHeads": 10,
      "intermediate": 6848,
      "vocab": 129280,
      "contextLength": 32768,
      "experts": 64,
      "activeExperts": 6,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 10 heads (10 KV)",
        "tooltip": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) (baidu/Unlimited-OCR) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via UnlimitedOCRForCausalLM (12 layers, D=1280; 3,907,073 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) Live Walkthrough",
          "narration": "Traces Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) across Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) (12 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "baidu_unlimited_ocr_arch.spotlight",
          "title": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower): Semantic ViT Tower (SigLIP / CLIP High-Level Semantics)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_sem = SigLIP_ViT(Resize_384(I))",
          "narration": "Extracts global object semantics, OCR concepts, and world-knowledge alignment from coarse visual patches. Configured on Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) (D=1280).",
          "insightCallout": "Transforms activations along SEMANTIC VIT inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2).",
          "contrastTag": "Unlimited-OCR / DeepSeek",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "deepseek-ai/DeepSeek-OCR"
    ],
    "displayName": "DeepSeek-OCR",
    "extendsSubFamily": "multimodal.multi_vision_backbone",
    "curatedSummary": "DeepSeek-OCR (deepseek-ai/DeepSeek-OCR) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via DeepseekOCRForCausalLM (12 layers, D=1280; 2,074,891 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "deepseek_ai_deepseek_ocr_arch",
      "hidden": 1280,
      "layers": 12,
      "heads": 10,
      "kvHeads": 10,
      "intermediate": 6848,
      "vocab": 129280,
      "contextLength": 8192,
      "experts": 64,
      "activeExperts": 6,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 10 heads (10 KV)",
        "tooltip": "DeepSeek-OCR (deepseek-ai/DeepSeek-OCR) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via DeepseekOCRForCausalLM (12 layers, D=1280; 2,074,891 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DeepSeek-OCR Live Walkthrough",
          "narration": "Traces DeepSeek-OCR across Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) (12 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "deepseek_ai_deepseek_ocr.spotlight",
          "title": "DeepSeek-OCR: Semantic ViT Tower (SigLIP / CLIP High-Level Semantics)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_sem = SigLIP_ViT(Resize_384(I))",
          "narration": "Extracts global object semantics, OCR concepts, and world-knowledge alignment from coarse visual patches. Configured on DeepSeek-OCR (D=1280).",
          "insightCallout": "Transforms activations along SEMANTIC VIT inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2).",
          "contrastTag": "DeepSeek-OCR",
          "importance": 3
        }
      }
    ]
  }
])
