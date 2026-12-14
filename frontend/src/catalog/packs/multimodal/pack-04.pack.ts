import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "ibm-granite/granite-speech-3.3-8b"
    ],
    "displayName": "granite-speech-3.3-8b",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "granite-speech-3.3-8b (ibm-granite/granite-speech-3.3-8b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via GraniteSpeechForConditionalGeneration (40 layers, D=4096; 5,121 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ibm_granite_granite_speech_3_3_8b_arch",
      "hidden": 4096,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 12800,
      "vocab": 49160,
      "contextLength": 131072
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "40 layers / 32 heads (8 KV)",
        "tooltip": "granite-speech-3.3-8b (ibm-granite/granite-speech-3.3-8b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via GraniteSpeechForConditionalGeneration (40 layers, D=4096; 5,121 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "granite-speech-3.3-8b Live Walkthrough",
          "narration": "Traces granite-speech-3.3-8b across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (40 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_granite_granite_spee.spotlight",
          "title": "granite-speech-3.3-8b: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on granite-speech-3.3-8b (D=4096).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "granite-speech-3.3-8b",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ibm-granite/granite-speech-5.0-2b"
    ],
    "displayName": "IBM Granite Speech 5.0 2B",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "IBM Granite Speech 5.0 2B (ibm-granite/granite-speech-5.0-2b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via GraniteSpeechForConditionalGeneration (40 layers, D=2048; 24,641 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ibm_granite_granite_speech_5_0_2b_arch",
      "hidden": 2048,
      "layers": 40,
      "heads": 16,
      "kvHeads": 4,
      "intermediate": 4096,
      "vocab": 100353,
      "contextLength": 16384
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "40 layers / 16 heads (4 KV)",
        "tooltip": "IBM Granite Speech 5.0 2B (ibm-granite/granite-speech-5.0-2b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via GraniteSpeechForConditionalGeneration (40 layers, D=2048; 24,641 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "IBM Granite Speech 5.0 2B Live Walkthrough",
          "narration": "Traces IBM Granite Speech 5.0 2B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (40 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_granite_granite_spee.spotlight",
          "title": "IBM Granite Speech 5.0 2B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on IBM Granite Speech 5.0 2B (D=2048).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "IBM Granite Speech 5.0 2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "jinaai/jina-embeddings-v4"
    ],
    "displayName": "Jina Embeddings v4",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Jina Embeddings v4 (jinaai/jina-embeddings-v4) implements Spatial-Merger / Pixel-Unshuffle VLM via JinaEmbeddingsV4Model (36 layers, D=2048; 176,297 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "jinaai_jina_embeddings_v4_arch",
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
      "kakaobrain/align-base"
    ],
    "displayName": "ALIGN",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "ALIGN (kakaobrain/align-base) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via AlignModel (12 layers, D=768; 12,093 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "kakaobrain_align_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30522,
      "contextLength": 512,
      "resolution": "289x289"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "ALIGN (kakaobrain/align-base) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via AlignModel (12 layers, D=768; 12,093 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ALIGN Live Walkthrough",
          "narration": "Traces ALIGN across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kakaobrain_align_base_ar.spotlight",
          "title": "ALIGN: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on ALIGN (D=768).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "ALIGN",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "laion/CLIP-ViT-B-32-laion2B-s34B-b79K"
    ],
    "displayName": "CLIP-ViT-B-32-laion2B-s34B-b79K",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "CLIP-ViT-B-32-laion2B-s34B-b79K (laion/CLIP-ViT-B-32-laion2B-s34B-b79K) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (12 layers, D=512; 6,104,242 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "laion_clip_vit_b_32_laion2b_s34b_b79k_arch",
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
        "tooltip": "CLIP-ViT-B-32-laion2B-s34B-b79K (laion/CLIP-ViT-B-32-laion2B-s34B-b79K) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (12 layers, D=512; 6,104,242 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CLIP-ViT-B-32-laion2B-s34B-b79K Live Walkthrough",
          "narration": "Traces CLIP-ViT-B-32-laion2B-s34B-b79K across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (12 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "laion_clip_vit_b_32_laio.spotlight",
          "title": "CLIP-ViT-B-32-laion2B-s34B-b79K: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on CLIP-ViT-B-32-laion2B-s34B-b79K (D=512).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "CLIP-ViT-B-32-laion2B-s3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "laion/CLIP-ViT-H-14-laion2B-s32B-b79K"
    ],
    "displayName": "OpenCLIP ViT-H/14",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "OpenCLIP ViT-H/14 (laion/CLIP-ViT-H-14-laion2B-s32B-b79K) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (24 layers, D=1024; 541,054 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "laion_clip_vit_h_14_laion2b_s32b_b79k_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "OpenCLIP ViT-H/14 (laion/CLIP-ViT-H-14-laion2B-s32B-b79K) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (24 layers, D=1024; 541,054 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "OpenCLIP ViT-H/14 Live Walkthrough",
          "narration": "Traces OpenCLIP ViT-H/14 across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "laion_clip_vit_h_14_laio.spotlight",
          "title": "OpenCLIP ViT-H/14: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on OpenCLIP ViT-H/14 (D=1024).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "OpenCLIP ViT-H/14",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "laion/clap-htsat-fused"
    ],
    "displayName": "CLAP / AST (Audio Classification & Embedding)",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "CLAP / AST (Audio Classification & Embedding) (laion/clap-htsat-fused) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via ClapModel (16 layers, D=768; 6,464,336 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "laion_clap_htsat_fused_arch",
      "hidden": 768,
      "layers": 16,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50265,
      "contextLength": 514
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers / 12 heads",
        "tooltip": "CLAP / AST (Audio Classification & Embedding) (laion/clap-htsat-fused) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via ClapModel (16 layers, D=768; 6,464,336 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CLAP / AST (Audio Classification & Embedding) Live Walkthrough",
          "narration": "Traces CLAP / AST (Audio Classification & Embedding) across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (16 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "laion_clap_htsat_fused_a.spotlight",
          "title": "CLAP / AST (Audio Classification & Embedding): Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on CLAP / AST (Audio Classification & Embedding) (D=768).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "CLAP / AST (Audio Classi",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "laion/clap-htsat-unfused"
    ],
    "displayName": "LAION CLAP",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "LAION CLAP (laion/clap-htsat-unfused) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via ClapModel (16 layers, D=768; 970,398 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "laion_clap_htsat_unfused_arch",
      "hidden": 768,
      "layers": 16,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50265,
      "contextLength": 514
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers / 12 heads",
        "tooltip": "LAION CLAP (laion/clap-htsat-unfused) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via ClapModel (16 layers, D=768; 970,398 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LAION CLAP Live Walkthrough",
          "narration": "Traces LAION CLAP across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (16 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "laion_clap_htsat_unfused.spotlight",
          "title": "LAION CLAP: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on LAION CLAP (D=768).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "LAION CLAP",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "laion/larger_clap_general"
    ],
    "displayName": "larger_clap_general",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "larger_clap_general (laion/larger_clap_general) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via ClapModel (16 layers, D=768; 560,608 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "laion_larger_clap_general_arch",
      "hidden": 768,
      "layers": 16
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers",
        "tooltip": "larger_clap_general (laion/larger_clap_general) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via ClapModel (16 layers, D=768; 560,608 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "larger_clap_general Live Walkthrough",
          "narration": "Traces larger_clap_general across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (16 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "laion_larger_clap_genera.spotlight",
          "title": "larger_clap_general: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on larger_clap_general (D=768).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "larger_clap_general",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "llava-hf/llava-1.5-7b-hf"
    ],
    "displayName": "LLaVA 1.5 7B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "LLaVA 1.5 7B (llava-hf/llava-1.5-7b-hf) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via LlavaForConditionalGeneration (24 layers, D=1024; 767,084 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "llava_hf_llava_1_5_7b_hf_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 32064,
      "contextLength": 4096,
      "resolution": "336x336"
    }
  },
  {
    "repoIds": [
      "llava-hf/llava-onevision-qwen2-7b-ov-hf"
    ],
    "displayName": "LLaVA-OneVision 7B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "LLaVA-OneVision 7B (llava-hf/llava-onevision-qwen2-7b-ov-hf) implements Spatial-Merger / Pixel-Unshuffle VLM via LlavaOnevisionForConditionalGeneration (28 layers, D=3584; 43,255 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "llava_hf_llava_onevision_qwen2_7b_ov_hf_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152128,
      "resolution": "384x384"
    }
  },
  {
    "repoIds": [
      "llava-hf/llava-v1.6-mistral-7b-hf"
    ],
    "displayName": "LLaVA-NeXT (1.6) Mistral 7B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "LLaVA-NeXT (1.6) Mistral 7B (llava-hf/llava-v1.6-mistral-7b-hf) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via LlavaNextForConditionalGeneration (24 layers, D=1024; 140,874 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "llava_hf_llava_v1_6_mistral_7b_hf_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 32064,
      "contextLength": 32768,
      "resolution": "336x336"
    }
  },
  {
    "repoIds": [
      "luodian/OTTER-Image-MPT7B"
    ],
    "displayName": "Otter",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Otter (luodian/OTTER-Image-MPT7B) implements Spatial-Merger / Pixel-Unshuffle VLM via OtterForConditionalGeneration (24 layers, D=4096; 60 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "luodian_otter_image_mpt7b_arch",
      "hidden": 4096,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 50432,
      "contextLength": 2048,
      "resolution": "224x224"
    }
  },
  {
    "repoIds": [
      "mPLUG/mPLUG-Owl3-7B-240728"
    ],
    "displayName": "mPLUG-Owl3",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "mPLUG-Owl3 (mPLUG/mPLUG-Owl3-7B-240728) implements Spatial-Merger / Pixel-Unshuffle VLM via mPLUGOwl3Model (28 layers, D=3584; 107 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "mplug_mplug_owl3_7b_240728_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 151851,
      "contextLength": 32768,
      "resolution": "384x384"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.2-11B-Vision-Instruct"
    ],
    "displayName": "Llama 3.2 11B Vision",
    "extendsSubFamily": "multimodal.cross_attention_vlm",
    "curatedSummary": "Llama 3.2 11B Vision (meta-llama/Llama-3.2-11B-Vision-Instruct) implements Gated Cross-Attention VLM (Mllama / Flamingo) via MllamaForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 47,166 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "meta_llama_llama_3_2_11b_vision_instruct_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-3.2-90B-Vision-Instruct"
    ],
    "displayName": "Llama 3.2 90B Vision",
    "extendsSubFamily": "multimodal.cross_attention_vlm",
    "curatedSummary": "Llama 3.2 90B Vision (meta-llama/Llama-3.2-90B-Vision-Instruct) implements Gated Cross-Attention VLM (Mllama / Flamingo) via MllamaForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 231 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "meta_llama_llama_3_2_90b_vision_instruct_arch"
    }
  },
  {
    "repoIds": [
      "meta-llama/Llama-4-Maverick-17B-128E-Instruct"
    ],
    "displayName": "Llama 4 Maverick (17B-128E)",
    "extendsSubFamily": "multimodal.early_fusion_moe_vlm",
    "curatedSummary": "Llama 4 Maverick (17B-128E) (meta-llama/Llama-4-Maverick-17B-128E-Instruct) implements Early-Fusion Chunked-Attention MoE VLM (Llama 4) via Llama4ForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 21,836 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "meta_llama_llama_4_maverick_17b_128e_instruct_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Early-Fusion",
        "tooltip": "Llama 4 Maverick (17B-128E) (meta-llama/Llama-4-Maverick-17B-128E-Instruct) implements Early-Fusion Chunked-Attention MoE VLM (Llama 4) via Llama4ForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 21,836 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Llama 4 Maverick (17B-128E) Live Walkthrough",
          "narration": "Traces Llama 4 Maverick (17B-128E) across Early-Fusion Chunked-Attention MoE VLM (Llama 4) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "meta_llama_llama_4_maver.spotlight",
          "title": "Llama 4 Maverick (17B-128E): MetaCLIP Native ViT & Pixel-Shuffle Vision Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_tok = MLP(PixelShuffle_2x2(MetaCLIP(Image)))",
          "narration": "Encodes image tiles with MetaCLIP ViT and compresses 2x2 patch neighborhoods into unified model dimension D. Configured on Llama 4 Maverick (17B-128E) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VISION + SHUFFLE inside Early-Fusion Chunked-Attention MoE VLM (Llama 4).",
          "contrastTag": "Llama 4 Maverick (17B-12",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "meta-llama/Llama-4-Scout-17B-16E-Instruct"
    ],
    "displayName": "Llama 4 Scout (17B-16E)",
    "extendsSubFamily": "multimodal.early_fusion_moe_vlm",
    "curatedSummary": "Llama 4 Scout (17B-16E) (meta-llama/Llama-4-Scout-17B-16E-Instruct) implements Early-Fusion Chunked-Attention MoE VLM (Llama 4) via Llama4ForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 103,483 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "meta_llama_llama_4_scout_17b_16e_instruct_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Early-Fusion",
        "tooltip": "Llama 4 Scout (17B-16E) (meta-llama/Llama-4-Scout-17B-16E-Instruct) implements Early-Fusion Chunked-Attention MoE VLM (Llama 4) via Llama4ForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 103,483 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Llama 4 Scout (17B-16E) Live Walkthrough",
          "narration": "Traces Llama 4 Scout (17B-16E) across Early-Fusion Chunked-Attention MoE VLM (Llama 4) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "meta_llama_llama_4_scout.spotlight",
          "title": "Llama 4 Scout (17B-16E): MetaCLIP Native ViT & Pixel-Shuffle Vision Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_tok = MLP(PixelShuffle_2x2(MetaCLIP(Image)))",
          "narration": "Encodes image tiles with MetaCLIP ViT and compresses 2x2 patch neighborhoods into unified model dimension D. Configured on Llama 4 Scout (17B-16E) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VISION + SHUFFLE inside Early-Fusion Chunked-Attention MoE VLM (Llama 4).",
          "contrastTag": "Llama 4 Scout (17B-16E)",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "meta-llama/Llama-Guard-4-12B"
    ],
    "displayName": "Llama Guard 4 12B",
    "extendsSubFamily": "multimodal.early_fusion_moe_vlm",
    "curatedSummary": "Llama Guard 4 12B (meta-llama/Llama-Guard-4-12B) implements Early-Fusion Chunked-Attention MoE VLM (Llama 4) via Llama4ForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 125,671 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "meta_llama_llama_guard_4_12b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Early-Fusion",
        "tooltip": "Llama Guard 4 12B (meta-llama/Llama-Guard-4-12B) implements Early-Fusion Chunked-Attention MoE VLM (Llama 4) via Llama4ForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 125,671 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Llama Guard 4 12B Live Walkthrough",
          "narration": "Traces Llama Guard 4 12B across Early-Fusion Chunked-Attention MoE VLM (Llama 4) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "meta_llama_llama_guard_4.spotlight",
          "title": "Llama Guard 4 12B: MetaCLIP Native ViT & Pixel-Shuffle Vision Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_tok = MLP(PixelShuffle_2x2(MetaCLIP(Image)))",
          "narration": "Encodes image tiles with MetaCLIP ViT and compresses 2x2 patch neighborhoods into unified model dimension D. Configured on Llama Guard 4 12B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VISION + SHUFFLE inside Early-Fusion Chunked-Attention MoE VLM (Llama 4).",
          "contrastTag": "Llama Guard 4 12B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "meta-models/Muse-Spark-Open-816B-A42B"
    ],
    "displayName": "Muse Spark Open 816B-A42B",
    "extendsSubFamily": "multimodal.thinker_talker_omni",
    "curatedSummary": "Muse Spark Open 816B-A42B (meta-models/Muse-Spark-Open-816B-A42B) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via MuseSparkForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 9,425 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "meta_models_muse_spark_open_816b_a42b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Thinker-Talker Omni",
        "tooltip": "Muse Spark Open 816B-A42B (meta-models/Muse-Spark-Open-816B-A42B) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via MuseSparkForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 9,425 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Muse Spark Open 816B-A42B Live Walkthrough",
          "narration": "Traces Muse Spark Open 816B-A42B across Thinker-Talker Omni Multimodal System (Qwen-Omni) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "meta_models_muse_spark_o.spotlight",
          "title": "Muse Spark Open 816B-A42B: NaViT / Dynamic Vision + Video Frame Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Merger(ViT(images_or_video))",
          "narration": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on Muse Spark Open 816B-A42B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni).",
          "contrastTag": "Muse Spark Open 816B-A42",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/BiomedCLIP-PubMedBERT_256-vit_base_patch16_224"
    ],
    "displayName": "BiomedCLIP",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "BiomedCLIP (microsoft/BiomedCLIP-PubMedBERT_256-vit_base_patch16_224) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via Symmetric Dual-Tower Contrastive (4 architectural stages, multi-stage latent tensor pipeline; 118,704 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_biomedclip_pubmedbert_256_vit_base_patch16_224_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Symmetric Dual-Tower",
        "tooltip": "BiomedCLIP (microsoft/BiomedCLIP-PubMedBERT_256-vit_base_patch16_224) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via Symmetric Dual-Tower Contrastive (4 architectural stages, multi-stage latent tensor pipeline; 118,704 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BiomedCLIP Live Walkthrough",
          "narration": "Traces BiomedCLIP across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_biomedclip_pub.spotlight",
          "title": "BiomedCLIP: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on BiomedCLIP (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "BiomedCLIP",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/Florence-2-base"
    ],
    "displayName": "Florence-2 Base",
    "extendsSubFamily": "multimodal.vision_encoder_decoder",
    "curatedSummary": "Florence-2 Base (microsoft/Florence-2-base) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via Florence2ForConditionalGeneration (6 layers, D=768; 14,805,383 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "microsoft_florence_2_base_arch",
      "hidden": 768,
      "layers": 6,
      "heads": 4,
      "intermediate": 3072,
      "vocab": 51289,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "microsoft/Florence-2-large"
    ],
    "displayName": "Florence-2 Large",
    "extendsSubFamily": "multimodal.vision_encoder_decoder",
    "curatedSummary": "Florence-2 Large (microsoft/Florence-2-large) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via Florence2ForConditionalGeneration (12 layers, D=1024; 232,664 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_florence_2_large_arch",
      "hidden": 1024,
      "layers": 12,
      "heads": 8,
      "intermediate": 4096,
      "vocab": 51289,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "microsoft/Phi-3.5-vision-instruct"
    ],
    "displayName": "Phi-3.5-Vision",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Phi-3.5-Vision (microsoft/Phi-3.5-vision-instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Phi3VForCausalLM (32 layers, D=3072; 277,256 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_phi_3_5_vision_instruct_arch",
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
      "microsoft/Phi-4-multimodal-instruct"
    ],
    "displayName": "Phi-4-Multimodal",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "Phi-4-Multimodal (microsoft/Phi-4-multimodal-instruct) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Phi4MMForCausalLM (32 layers, D=3072; 80,924 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_phi_4_multimodal_instruct_arch",
      "hidden": 3072,
      "layers": 32,
      "heads": 24,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 200064,
      "contextLength": 131072
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 24 heads (8 KV)",
        "tooltip": "Phi-4-Multimodal (microsoft/Phi-4-multimodal-instruct) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Phi4MMForCausalLM (32 layers, D=3072; 80,924 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Phi-4-Multimodal Live Walkthrough",
          "narration": "Traces Phi-4-Multimodal across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (32 layers, D=3072)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_phi_4_multimod.spotlight",
          "title": "Phi-4-Multimodal: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Phi-4-Multimodal (D=3072).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "Phi-4-Multimodal",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/kosmos-2-patch14-224"
    ],
    "displayName": "Kosmos-2",
    "extendsSubFamily": "multimodal.fusion_encoder_vl",
    "curatedSummary": "Kosmos-2 (microsoft/kosmos-2-patch14-224) implements Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower) via Kosmos2ForConditionalGeneration (24 layers, D=1024; 7,562 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_kosmos_2_patch14_224_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 65037,
      "contextLength": 2048,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "Kosmos-2 (microsoft/kosmos-2-patch14-224) implements Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower) via Kosmos2ForConditionalGeneration (24 layers, D=1024; 7,562 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Kosmos-2 Live Walkthrough",
          "narration": "Traces Kosmos-2 across Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_kosmos_2_patch.spotlight",
          "title": "Kosmos-2: Unimodal Vision ViT / Patch Feature Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_v = VisualEncoder(ImagePatches)",
          "narration": "Encodes raw RGB patches or ConvNeXt/ViT maps with visual modality type embeddings. Configured on Kosmos-2 (D=1024).",
          "insightCallout": "Transforms activations along VISION ENCODER inside Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower).",
          "contrastTag": "Kosmos-2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/layoutlmv3-base"
    ],
    "displayName": "LayoutLMv3 Base",
    "extendsSubFamily": "multimodal.layout_aware_document",
    "curatedSummary": "LayoutLMv3 Base (microsoft/layoutlmv3-base) implements 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT) via 2D Document Layout Transformer (12 layers, D=768; 650,262 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_layoutlmv3_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50265,
      "contextLength": 514
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "LayoutLMv3 Base (microsoft/layoutlmv3-base) implements 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT) via 2D Document Layout Transformer (12 layers, D=768; 650,262 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LayoutLMv3 Base Live Walkthrough",
          "narration": "Traces LayoutLMv3 Base across 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_layoutlmv3_bas.spotlight",
          "title": "LayoutLMv3 Base: Text Token + Normalized 2D BBox (x0,y0,x1,y1) Embeddings",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E = TokEmb(text) + Emb_x(x0,x1) + Emb_y(y0,y1) + Emb_w_h",
          "narration": "Combines OCR subword tokens with four discretized 2D OCR bounding-box coordinate and box-dimension embeddings. Configured on LayoutLMv3 Base (D=768).",
          "insightCallout": "Transforms activations along 2D BBOX EMBED inside 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT).",
          "contrastTag": "LayoutLMv3 Base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/layoutxlm-base"
    ],
    "displayName": "LayoutXLM Base",
    "extendsSubFamily": "multimodal.layout_aware_document",
    "curatedSummary": "LayoutXLM Base (microsoft/layoutxlm-base) implements 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT) via 2D Document Layout Transformer (12 layers, D=768; 5,587 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_layoutxlm_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 250002,
      "contextLength": 514
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "LayoutXLM Base (microsoft/layoutxlm-base) implements 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT) via 2D Document Layout Transformer (12 layers, D=768; 5,587 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LayoutXLM Base Live Walkthrough",
          "narration": "Traces LayoutXLM Base across 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_layoutxlm_base.spotlight",
          "title": "LayoutXLM Base: Text Token + Normalized 2D BBox (x0,y0,x1,y1) Embeddings",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E = TokEmb(text) + Emb_x(x0,x1) + Emb_y(y0,y1) + Emb_w_h",
          "narration": "Combines OCR subword tokens with four discretized 2D OCR bounding-box coordinate and box-dimension embeddings. Configured on LayoutXLM Base (D=768).",
          "insightCallout": "Transforms activations along 2D BBOX EMBED inside 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT).",
          "contrastTag": "LayoutXLM Base",
          "importance": 3
        }
      }
    ]
  }
])
