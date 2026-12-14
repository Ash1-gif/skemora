import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "deepseek-ai/Janus-Pro-7B"
    ],
    "displayName": "Janus-Pro 7B",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "Janus-Pro 7B (deepseek-ai/Janus-Pro-7B) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Unified Discrete Any-to-Any (4 architectural stages, multi-stage latent tensor pipeline; 5,403 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "deepseek_ai_janus_pro_7b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Discrete Any-to-Any",
        "tooltip": "Janus-Pro 7B (deepseek-ai/Janus-Pro-7B) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Unified Discrete Any-to-Any (4 architectural stages, multi-stage latent tensor pipeline; 5,403 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Janus-Pro 7B Live Walkthrough",
          "narration": "Traces Janus-Pro 7B across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "deepseek_ai_janus_pro_7b.spotlight",
          "title": "Janus-Pro 7B: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on Janus-Pro 7B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "Janus-Pro 7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "deepseek-ai/deepseek-vl-7b-chat"
    ],
    "displayName": "DeepSeek-VL 7B",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "DeepSeek-VL 7B (deepseek-ai/deepseek-vl-7b-chat) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via MultiModalityCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 1,984 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "deepseek_ai_deepseek_vl_7b_chat_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Discrete Any-to-Any",
        "tooltip": "DeepSeek-VL 7B (deepseek-ai/deepseek-vl-7b-chat) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via MultiModalityCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 1,984 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DeepSeek-VL 7B Live Walkthrough",
          "narration": "Traces DeepSeek-VL 7B across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "deepseek_ai_deepseek_vl_.spotlight",
          "title": "DeepSeek-VL 7B: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on DeepSeek-VL 7B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "DeepSeek-VL 7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "deepseek-ai/deepseek-vl2"
    ],
    "displayName": "DeepSeek-VL2",
    "extendsSubFamily": "multimodal.multi_vision_backbone",
    "curatedSummary": "DeepSeek-VL2 (deepseek-ai/deepseek-vl2) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via Dual/Multi-Vision Tower VLM (4 architectural stages, multi-stage latent tensor pipeline; 1,653 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "deepseek_ai_deepseek_vl2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dual/Multi-Vision Tower VLM",
        "tooltip": "DeepSeek-VL2 (deepseek-ai/deepseek-vl2) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via Dual/Multi-Vision Tower VLM (4 architectural stages, multi-stage latent tensor pipeline; 1,653 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DeepSeek-VL2 Live Walkthrough",
          "narration": "Traces DeepSeek-VL2 across Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "deepseek_ai_deepseek_vl2.spotlight",
          "title": "DeepSeek-VL2: Semantic ViT Tower (SigLIP / CLIP High-Level Semantics)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_sem = SigLIP_ViT(Resize_384(I))",
          "narration": "Extracts global object semantics, OCR concepts, and world-knowledge alignment from coarse visual patches. Configured on DeepSeek-VL2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SEMANTIC VIT inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2).",
          "contrastTag": "DeepSeek-VL2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "docling-project/SmolDocling-256M-preview"
    ],
    "displayName": "SmolDocling 256M",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "SmolDocling 256M (docling-project/SmolDocling-256M-preview) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics3ForConditionalGeneration (30 layers, D=576; 25,890 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "docling_project_smoldocling_256m_preview_arch",
      "hidden": 576,
      "layers": 30,
      "heads": 9,
      "kvHeads": 3,
      "intermediate": 1536,
      "vocab": 49280,
      "contextLength": 8192,
      "resolution": "512x512"
    }
  },
  {
    "repoIds": [
      "ds4sd/SmolDocling-256M-preview"
    ],
    "displayName": "SmolDocling 256M",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "SmolDocling 256M (ds4sd/SmolDocling-256M-preview) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics3ForConditionalGeneration (30 layers, D=576; 25,890 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ds4sd_smoldocling_256m_preview_arch",
      "hidden": 576,
      "layers": 30,
      "heads": 9,
      "kvHeads": 3,
      "intermediate": 1536,
      "vocab": 49280,
      "contextLength": 8192,
      "resolution": "512x512"
    }
  },
  {
    "repoIds": [
      "echo840/Monkey"
    ],
    "displayName": "Monkey",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Monkey (echo840/Monkey) implements Spatial-Merger / Pixel-Unshuffle VLM via MonkeyLMHeadModel (32 layers, D=4096; 51 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "echo840_monkey_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "intermediate": 22016,
      "vocab": 151936,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "facebook/metaclip-h14-fullcc2.5b"
    ],
    "displayName": "MetaCLIP",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "MetaCLIP (facebook/metaclip-h14-fullcc2.5b) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (24 layers, D=1024; 2,111 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_metaclip_h14_fullcc2_5b_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "MetaCLIP (facebook/metaclip-h14-fullcc2.5b) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (24 layers, D=1024; 2,111 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MetaCLIP Live Walkthrough",
          "narration": "Traces MetaCLIP across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_metaclip_h14_fu.spotlight",
          "title": "MetaCLIP: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on MetaCLIP (D=1024).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "MetaCLIP",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/nougat-base"
    ],
    "displayName": "Nougat",
    "extendsSubFamily": "multimodal.vision_encoder_decoder",
    "curatedSummary": "Nougat (facebook/nougat-base) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via VisionEncoderDecoderModel (3 architectural stages, multi-stage latent tensor pipeline; 4,346 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_nougat_base_arch"
    }
  },
  {
    "repoIds": [
      "fixie-ai/ultravox-v0_5-llama-3_1-8b"
    ],
    "displayName": "Ultravox v0.5",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "Ultravox v0.5 (fixie-ai/ultravox-v0_5-llama-3_1-8b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via UltravoxModel (5 architectural stages, D=4096; 1,954 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "fixie_ai_ultravox_v0_5_llama_3_1_8b_arch",
      "hidden": 4096,
      "vocab": 128256
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio-Language Model",
        "tooltip": "Ultravox v0.5 (fixie-ai/ultravox-v0_5-llama-3_1-8b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via UltravoxModel (5 architectural stages, D=4096; 1,954 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Ultravox v0.5 Live Walkthrough",
          "narration": "Traces Ultravox v0.5 across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (5 architectural stages, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "fixie_ai_ultravox_v0_5_l.spotlight",
          "title": "Ultravox v0.5: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Ultravox v0.5 (D=4096).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "Ultravox v0.5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "fixie-ai/ultravox-v0_5-llama-3_2-1b"
    ],
    "displayName": "ultravox-v0_5-llama-3_2-1b",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "ultravox-v0_5-llama-3_2-1b (fixie-ai/ultravox-v0_5-llama-3_2-1b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via UltravoxModel (16 layers, D=4096; 21,049 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "fixie_ai_ultravox_v0_5_llama_3_2_1b_arch",
      "hidden": 4096,
      "layers": 16,
      "heads": 32,
      "vocab": 128256
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "16 layers / 32 heads",
        "tooltip": "ultravox-v0_5-llama-3_2-1b (fixie-ai/ultravox-v0_5-llama-3_2-1b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via UltravoxModel (16 layers, D=4096; 21,049 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ultravox-v0_5-llama-3_2-1b Live Walkthrough",
          "narration": "Traces ultravox-v0_5-llama-3_2-1b across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (16 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "fixie_ai_ultravox_v0_5_l.spotlight",
          "title": "ultravox-v0_5-llama-3_2-1b: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on ultravox-v0_5-llama-3_2-1b (D=4096).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "ultravox-v0_5-llama-3_2-",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/gemma-3-12b-it"
    ],
    "displayName": "Gemma 3 12B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "Gemma 3 12B (google/gemma-3-12b-it) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via Gemma3ForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 312,546 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_gemma_3_12b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-3-27b-it"
    ],
    "displayName": "Gemma 3 27B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "Gemma 3 27B (google/gemma-3-27b-it) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via Gemma3ForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 208,877 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_gemma_3_27b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-3-4b-it"
    ],
    "displayName": "Gemma 3 4B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "Gemma 3 4B (google/gemma-3-4b-it) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via Gemma3ForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 906,936 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_gemma_3_4b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-3n-E2B-it"
    ],
    "displayName": "gemma-3n-E2B-it",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "gemma-3n-E2B-it (google/gemma-3n-E2B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma3nForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 24,501 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_gemma_3n_e2b_it_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Discrete Any-to-Any",
        "tooltip": "gemma-3n-E2B-it (google/gemma-3n-E2B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma3nForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 24,501 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "gemma-3n-E2B-it Live Walkthrough",
          "narration": "Traces gemma-3n-E2B-it across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_gemma_3n_e2b_it_a.spotlight",
          "title": "gemma-3n-E2B-it: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on gemma-3n-E2B-it (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "gemma-3n-E2B-it",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/gemma-3n-E4B-it"
    ],
    "displayName": "gemma-3n-E4B-it",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "gemma-3n-E4B-it (google/gemma-3n-E4B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma3nForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 12,596 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_gemma_3n_e4b_it_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Discrete Any-to-Any",
        "tooltip": "gemma-3n-E4B-it (google/gemma-3n-E4B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma3nForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 12,596 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "gemma-3n-E4B-it Live Walkthrough",
          "narration": "Traces gemma-3n-E4B-it across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_gemma_3n_e4b_it_a.spotlight",
          "title": "gemma-3n-E4B-it: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on gemma-3n-E4B-it (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "gemma-3n-E4B-it",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/gemma-4-12B-it"
    ],
    "displayName": "Gemma 4 12B",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "Gemma 4 12B (google/gemma-4-12B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4UnifiedForConditionalGeneration (48 layers, D=3840; 1,384,094 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_gemma_4_12b_it_arch",
      "hidden": 3840,
      "layers": 48,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 15360,
      "vocab": 262144,
      "contextLength": 262144
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "48 layers / 16 heads (8 KV)",
        "tooltip": "Gemma 4 12B (google/gemma-4-12B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4UnifiedForConditionalGeneration (48 layers, D=3840; 1,384,094 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Gemma 4 12B Live Walkthrough",
          "narration": "Traces Gemma 4 12B across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (48 layers, D=3840)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_gemma_4_12b_it_ar.spotlight",
          "title": "Gemma 4 12B: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on Gemma 4 12B (D=3840).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "Gemma 4 12B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/gemma-4-26B-A4B-it"
    ],
    "displayName": "Gemma 4 26B A4B",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "Gemma 4 26B A4B (google/gemma-4-26B-A4B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4ForConditionalGeneration (30 layers, D=2816; 3,229,086 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_gemma_4_26b_a4b_it_arch",
      "hidden": 2816,
      "layers": 30,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 2112,
      "vocab": 262144,
      "contextLength": 262144,
      "experts": 128
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "30 layers / 16 heads (8 KV)",
        "tooltip": "Gemma 4 26B A4B (google/gemma-4-26B-A4B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4ForConditionalGeneration (30 layers, D=2816; 3,229,086 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Gemma 4 26B A4B Live Walkthrough",
          "narration": "Traces Gemma 4 26B A4B across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (30 layers, D=2816)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_gemma_4_26b_a4b_i.spotlight",
          "title": "Gemma 4 26B A4B: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on Gemma 4 26B A4B (D=2816).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "Gemma 4 26B A4B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/gemma-4-31B-it"
    ],
    "displayName": "Gemma 4 31B",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "Gemma 4 31B (google/gemma-4-31B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4ForConditionalGeneration (60 layers, D=5376; 5,114,574 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_gemma_4_31b_it_arch",
      "hidden": 5376,
      "layers": 60,
      "heads": 32,
      "kvHeads": 16,
      "intermediate": 21504,
      "vocab": 262144,
      "contextLength": 262144
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "60 layers / 32 heads (16 KV)",
        "tooltip": "Gemma 4 31B (google/gemma-4-31B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4ForConditionalGeneration (60 layers, D=5376; 5,114,574 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Gemma 4 31B Live Walkthrough",
          "narration": "Traces Gemma 4 31B across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (60 layers, D=5376)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_gemma_4_31b_it_ar.spotlight",
          "title": "Gemma 4 31B: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on Gemma 4 31B (D=5376).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "Gemma 4 31B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/gemma-4-E2B-it"
    ],
    "displayName": "Gemma 4 E2B",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "Gemma 4 E2B (google/gemma-4-E2B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4ForConditionalGeneration (35 layers, D=1536; 2,581,611 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_gemma_4_e2b_it_arch",
      "hidden": 1536,
      "layers": 35,
      "heads": 8,
      "kvHeads": 1,
      "intermediate": 6144,
      "vocab": 262144,
      "contextLength": 131072
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "35 layers / 8 heads (1 KV)",
        "tooltip": "Gemma 4 E2B (google/gemma-4-E2B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4ForConditionalGeneration (35 layers, D=1536; 2,581,611 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Gemma 4 E2B Live Walkthrough",
          "narration": "Traces Gemma 4 E2B across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (35 layers, D=1536)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_gemma_4_e2b_it_ar.spotlight",
          "title": "Gemma 4 E2B: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on Gemma 4 E2B (D=1536).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "Gemma 4 E2B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/gemma-4-E4B-it"
    ],
    "displayName": "Gemma 4 E4B",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "Gemma 4 E4B (google/gemma-4-E4B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4ForConditionalGeneration (42 layers, D=2560; 3,485,947 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_gemma_4_e4b_it_arch",
      "hidden": 2560,
      "layers": 42,
      "heads": 8,
      "kvHeads": 2,
      "intermediate": 10240,
      "vocab": 262144,
      "contextLength": 131072
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "42 layers / 8 heads (2 KV)",
        "tooltip": "Gemma 4 E4B (google/gemma-4-E4B-it) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Gemma4ForConditionalGeneration (42 layers, D=2560; 3,485,947 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Gemma 4 E4B Live Walkthrough",
          "narration": "Traces Gemma 4 E4B across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (42 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_gemma_4_e4b_it_ar.spotlight",
          "title": "Gemma 4 E4B: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on Gemma 4 E4B (D=2560).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "Gemma 4 E4B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/medgemma-4b-it"
    ],
    "displayName": "MedGemma 4B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "MedGemma 4B (google/medgemma-4b-it) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via Gemma3ForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 341,576 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_medgemma_4b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/paligemma-3b-pt-224"
    ],
    "displayName": "PaliGemma 3B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "PaliGemma 3B (google/paligemma-3b-pt-224) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via PaliGemmaForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 127,449 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_paligemma_3b_pt_224_arch"
    }
  },
  {
    "repoIds": [
      "google/paligemma2-10b-pt-448"
    ],
    "displayName": "PaliGemma 2 10B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "PaliGemma 2 10B (google/paligemma2-10b-pt-448) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via PaliGemmaForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 793 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "google_paligemma2_10b_pt_448_arch"
    }
  },
  {
    "repoIds": [
      "google/paligemma2-3b-pt-224"
    ],
    "displayName": "PaliGemma 2 3B 224",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "PaliGemma 2 3B 224 (google/paligemma2-3b-pt-224) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via PaliGemmaForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 4,195 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_paligemma2_3b_pt_224_arch"
    }
  },
  {
    "repoIds": [
      "google/pix2struct-base"
    ],
    "displayName": "Pix2Struct",
    "extendsSubFamily": "multimodal.vision_encoder_decoder",
    "curatedSummary": "Pix2Struct (google/pix2struct-base) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via Pix2StructForConditionalGeneration (12 layers, D=768; 13,173 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_pix2struct_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 50244
    }
  },
  {
    "repoIds": [
      "google/shieldgemma-2-4b-it"
    ],
    "displayName": "ShieldGemma 2 4B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "ShieldGemma 2 4B (google/shieldgemma-2-4b-it) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via ShieldGemma2ForImageClassification (3 architectural stages, multi-stage latent tensor pipeline; 8,380 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_shieldgemma_2_4b_it_arch"
    }
  },
  {
    "repoIds": [
      "ibm-granite/granite-docling-258M"
    ],
    "displayName": "Granite-Docling",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Granite-Docling (ibm-granite/granite-docling-258M) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics3ForConditionalGeneration (30 layers, D=576; 480,450 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "ibm_granite_granite_docling_258m_arch",
      "hidden": 576,
      "layers": 30,
      "heads": 9,
      "kvHeads": 3,
      "intermediate": 1536,
      "vocab": 100352,
      "contextLength": 8192,
      "resolution": "512x512"
    }
  },
  {
    "repoIds": [
      "ibm-granite/granite-speech-3.3-2b"
    ],
    "displayName": "Granite Speech 3.3 2B",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "Granite Speech 3.3 2B (ibm-granite/granite-speech-3.3-2b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via GraniteSpeechForConditionalGeneration (40 layers, D=2048; 20,850 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ibm_granite_granite_speech_3_3_2b_arch",
      "hidden": 2048,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 49160,
      "contextLength": 131072
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "40 layers / 32 heads (8 KV)",
        "tooltip": "Granite Speech 3.3 2B (ibm-granite/granite-speech-3.3-2b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via GraniteSpeechForConditionalGeneration (40 layers, D=2048; 20,850 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Granite Speech 3.3 2B Live Walkthrough",
          "narration": "Traces Granite Speech 3.3 2B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (40 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_granite_granite_spee.spotlight",
          "title": "Granite Speech 3.3 2B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Granite Speech 3.3 2B (D=2048).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "Granite Speech 3.3 2B",
          "importance": 3
        }
      }
    ]
  }
])
