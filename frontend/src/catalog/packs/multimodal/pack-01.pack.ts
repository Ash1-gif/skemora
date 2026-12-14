import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "01-ai/Yi-VL-34B"
    ],
    "displayName": "Yi-VL 34B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "Yi-VL 34B (01-ai/Yi-VL-34B) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via LlavaLlamaForCausalLM (60 layers, D=7168; 581 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "01_ai_yi_vl_34b_arch",
      "hidden": 7168,
      "layers": 60,
      "heads": 56,
      "kvHeads": 8,
      "intermediate": 20480,
      "vocab": 64000,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "ByteDance-Seed/BAGEL-7B-MoT"
    ],
    "displayName": "BAGEL-7B-MoT",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "BAGEL-7B-MoT (ByteDance-Seed/BAGEL-7B-MoT) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via BagelForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 9,492 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bytedance_seed_bagel_7b_mot_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Discrete Any-to-Any",
        "tooltip": "BAGEL-7B-MoT (ByteDance-Seed/BAGEL-7B-MoT) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via BagelForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 9,492 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BAGEL-7B-MoT Live Walkthrough",
          "narration": "Traces BAGEL-7B-MoT across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "bytedance_seed_bagel_7b_.spotlight",
          "title": "BAGEL-7B-MoT: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on BAGEL-7B-MoT (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "BAGEL-7B-MoT",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ByteDance-Seed/UI-TARS-1.5-7B"
    ],
    "displayName": "UI-TARS-1.5-7B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "UI-TARS-1.5-7B (ByteDance-Seed/UI-TARS-1.5-7B) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (28 layers, D=3584; 14,620 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "bytedance_seed_ui_tars_1_5_7b_arch",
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
      "CohereLabs/command-a-plus-05-2026-w4a4"
    ],
    "displayName": "Command A+ 218B-A25B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "Command A+ 218B-A25B (CohereLabs/command-a-plus-05-2026-w4a4) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via Cohere2VisionForConditionalGeneration (32 layers, D=4096; 5,162 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "coherelabs_command_a_plus_05_2026_w4a4_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 128,
      "kvHeads": 8,
      "intermediate": 4096,
      "vocab": 262144,
      "contextLength": 200000,
      "experts": 128,
      "activeExperts": 8,
      "resolution": "512x512"
    }
  },
  {
    "repoIds": [
      "Efficient-Large-Model/VILA1.5-13b"
    ],
    "displayName": "VILA",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "VILA (Efficient-Large-Model/VILA1.5-13b) implements Spatial-Merger / Pixel-Unshuffle VLM via LlavaLlamaModel (3 architectural stages, D=5120; 109 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "efficient_large_model_vila1_5_13b_arch",
      "hidden": 5120
    }
  },
  {
    "repoIds": [
      "HiDream-ai/HiDream-O1-Image"
    ],
    "displayName": "HiDream-O1-Image",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "HiDream-O1-Image (HiDream-ai/HiDream-O1-Image) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen3VLForConditionalGeneration (36 layers, D=4096; 47,411 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "hidream_ai_hidream_o1_image_arch",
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
      "HuggingFaceM4/Idefics3-8B-Llama3"
    ],
    "displayName": "Idefics3 8B Llama3",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Idefics3 8B Llama3 (HuggingFaceM4/Idefics3-8B-Llama3) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics3ForConditionalGeneration (32 layers, D=4096; 32,699 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "huggingfacem4_idefics3_8b_llama3_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 128259,
      "contextLength": 131072,
      "resolution": "364x364"
    }
  },
  {
    "repoIds": [
      "HuggingFaceM4/idefics2-8b"
    ],
    "displayName": "Idefics2 8B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Idefics2 8B (HuggingFaceM4/idefics2-8b) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics2ForConditionalGeneration (27 layers, D=1152; 3,801 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "huggingfacem4_idefics2_8b_arch",
      "hidden": 1152,
      "layers": 27,
      "heads": 16,
      "intermediate": 4304,
      "vocab": 32003,
      "contextLength": 32768,
      "resolution": "980x980"
    }
  },
  {
    "repoIds": [
      "HuggingFaceTB/SmolVLM-Instruct"
    ],
    "displayName": "SmolVLM-Instruct",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "SmolVLM-Instruct (HuggingFaceTB/SmolVLM-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics3ForConditionalGeneration (24 layers, D=2048; 15,860 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "huggingfacetb_smolvlm_instruct_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 8192,
      "vocab": 49155,
      "contextLength": 16384,
      "resolution": "384x384"
    }
  },
  {
    "repoIds": [
      "HuggingFaceTB/SmolVLM2-2.2B-Instruct"
    ],
    "displayName": "SmolVLM2-2.2B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "SmolVLM2-2.2B (HuggingFaceTB/SmolVLM2-2.2B-Instruct) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via SmolVLMForConditionalGeneration (24 layers, D=2048; 193,794 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "huggingfacetb_smolvlm2_2_2b_instruct_arch",
      "hidden": 2048,
      "layers": 24,
      "intermediate": 8192,
      "vocab": 49280,
      "contextLength": 8192,
      "resolution": "384x384"
    }
  },
  {
    "repoIds": [
      "HuggingFaceTB/SmolVLM2-256M-Video-Instruct"
    ],
    "displayName": "SmolVLM2-256M",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "SmolVLM2-256M (HuggingFaceTB/SmolVLM2-256M-Video-Instruct) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via SmolVLMForConditionalGeneration (30 layers, D=576; 45,086 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "huggingfacetb_smolvlm2_256m_video_instruct_arch",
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
      "HuggingFaceTB/SmolVLM2-500M-Video-Instruct"
    ],
    "displayName": "SmolVLM2-500M",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "SmolVLM2-500M (HuggingFaceTB/SmolVLM2-500M-Video-Instruct) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via SmolVLMForConditionalGeneration (32 layers, D=960; 1,365,476 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "huggingfacetb_smolvlm2_500m_video_instruct_arch",
      "hidden": 960,
      "layers": 32,
      "heads": 15,
      "kvHeads": 5,
      "intermediate": 2560,
      "vocab": 49280,
      "contextLength": 8192,
      "resolution": "512x512"
    }
  },
  {
    "repoIds": [
      "LanguageBind/Video-LLaVA-7B-hf"
    ],
    "displayName": "Video-LLaVA",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Video-LLaVA (LanguageBind/Video-LLaVA-7B-hf) implements Spatial-Merger / Pixel-Unshuffle VLM via VideoLlavaForConditionalGeneration (24 layers, D=1024; 8,676 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "languagebind_video_llava_7b_hf_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 32064,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "LiquidAI/LFM2.5-VL-450M"
    ],
    "displayName": "LiquidAI LFM2.5-VL-450M",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "LiquidAI LFM2.5-VL-450M (LiquidAI/LFM2.5-VL-450M) implements Spatial-Merger / Pixel-Unshuffle VLM via Lfm2VlForConditionalGeneration (16 layers, D=1024; 40,868 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "liquidai_lfm2_5_vl_450m_arch",
      "hidden": 1024,
      "layers": 16,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 6656,
      "vocab": 65536,
      "contextLength": 128000
    }
  },
  {
    "repoIds": [
      "MiniMaxAI/MiniMax-M3.1-Flash"
    ],
    "displayName": "MiniMax M3.1-Flash 428B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "MiniMax M3.1-Flash 428B (MiniMaxAI/MiniMax-M3.1-Flash) implements Spatial-Merger / Pixel-Unshuffle VLM via MiniMaxM3SparseForConditionalGeneration (60 layers, D=6144; 135,784 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "minimaxai_minimax_m3_1_flash_arch",
      "hidden": 6144,
      "layers": 60,
      "heads": 64,
      "kvHeads": 4,
      "intermediate": 3072,
      "vocab": 200064,
      "contextLength": 1048576,
      "experts": 128,
      "activeExperts": 4,
      "resolution": "672x672"
    }
  },
  {
    "repoIds": [
      "MiniMaxAI/MiniMax-M3"
    ],
    "displayName": "MiniMax M3 428B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "MiniMax M3 428B (MiniMaxAI/MiniMax-M3) implements Spatial-Merger / Pixel-Unshuffle VLM via MiniMaxM3SparseForConditionalGeneration (60 layers, D=6144; 395,058 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "minimaxai_minimax_m3_arch",
      "hidden": 6144,
      "layers": 60,
      "heads": 64,
      "kvHeads": 4,
      "intermediate": 3072,
      "vocab": 200064,
      "contextLength": 1048576,
      "experts": 128,
      "activeExperts": 4,
      "resolution": "2016x2016"
    }
  },
  {
    "repoIds": [
      "OS-Copilot/OS-Atlas-Base-7B"
    ],
    "displayName": "OS-Atlas-Base-7B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "OS-Atlas-Base-7B (OS-Copilot/OS-Atlas-Base-7B) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2VLForConditionalGeneration (28 layers, D=3584; 518 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "os_copilot_os_atlas_base_7b_arch",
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
      "OmniGen2/OmniGen2"
    ],
    "displayName": "OmniGen2",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "OmniGen2 (OmniGen2/OmniGen2) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via OmniGen2Pipeline (32 layers, D=2520; 5,277 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "omnigen2_omnigen2_arch",
      "hidden": 2520,
      "layers": 32,
      "heads": 21,
      "kvHeads": 7,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 21 heads (7 KV)",
        "tooltip": "OmniGen2 (OmniGen2/OmniGen2) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via OmniGen2Pipeline (32 layers, D=2520; 5,277 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "OmniGen2 Live Walkthrough",
          "narration": "Traces OmniGen2 across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (32 layers, D=2520)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "omnigen2_omnigen2_arch.spotlight",
          "title": "OmniGen2: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on OmniGen2 (D=2520).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "OmniGen2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "OpenGVLab/InternVL2_5-8B"
    ],
    "displayName": "InternVL2.5-8B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "InternVL2.5-8B (OpenGVLab/InternVL2_5-8B) implements Spatial-Merger / Pixel-Unshuffle VLM via InternVLChatModel (24 layers, D=1024; 13,387 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "opengvlab_internvl2_5_8b_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "resolution": "448x448"
    }
  },
  {
    "repoIds": [
      "OpenGVLab/InternVL3-8B"
    ],
    "displayName": "InternVL 2.5 / InternVL 3",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "InternVL 2.5 / InternVL 3 (OpenGVLab/InternVL3-8B) implements Spatial-Merger / Pixel-Unshuffle VLM via InternVLChatModel (24 layers, D=3584; 29,763 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "opengvlab_internvl3_8b_arch",
      "hidden": 3584,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "experts": 8,
      "resolution": "448x448"
    }
  },
  {
    "repoIds": [
      "OpenGVLab/InternVL3_5-8B"
    ],
    "displayName": "InternVL3.5-8B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "InternVL3.5-8B (OpenGVLab/InternVL3_5-8B) implements Spatial-Merger / Pixel-Unshuffle VLM via InternVLChatModel (24 layers, D=1024; 261,664 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "opengvlab_internvl3_5_8b_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "resolution": "448x448"
    }
  },
  {
    "repoIds": [
      "PaddlePaddle/PaddleOCR-VL-1.8"
    ],
    "displayName": "PaddleOCR-VL 1.8",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "PaddleOCR-VL 1.8 (PaddlePaddle/PaddleOCR-VL-1.8) implements Spatial-Merger / Pixel-Unshuffle VLM via PaddleOCRVLForConditionalGeneration (18 layers, D=1024; 59,236 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "paddlepaddle_paddleocr_vl_1_8_arch",
      "hidden": 1024,
      "layers": 18,
      "heads": 16,
      "kvHeads": 2,
      "intermediate": 3072,
      "vocab": 103424,
      "contextLength": 131072,
      "resolution": "384x384"
    }
  },
  {
    "repoIds": [
      "PaddlePaddle/PaddleOCR-VL"
    ],
    "displayName": "PaddleOCR-VL",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "PaddleOCR-VL (PaddlePaddle/PaddleOCR-VL) implements Spatial-Merger / Pixel-Unshuffle VLM via PaddleOCRVLForConditionalGeneration (18 layers, D=1024; 53,974 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "paddlepaddle_paddleocr_vl_arch",
      "hidden": 1024,
      "layers": 18,
      "heads": 16,
      "kvHeads": 2,
      "intermediate": 3072,
      "vocab": 103424,
      "contextLength": 131072,
      "resolution": "384x384"
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2-Audio-7B-Instruct"
    ],
    "displayName": "Qwen2-Audio 7B",
    "extendsSubFamily": "multimodal.audio_language_model",
    "curatedSummary": "Qwen2-Audio 7B (Qwen/Qwen2-Audio-7B-Instruct) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Qwen2AudioForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 142,932 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen2_audio_7b_instruct_arch",
      "intermediate": 11008,
      "vocab": 156032,
      "contextLength": 8192
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Audio-Language Model",
        "tooltip": "Qwen2-Audio 7B (Qwen/Qwen2-Audio-7B-Instruct) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Qwen2AudioForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 142,932 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen2-Audio 7B Live Walkthrough",
          "narration": "Traces Qwen2-Audio 7B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen2_audio_7b_inst.spotlight",
          "title": "Qwen2-Audio 7B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "M = Conv1d_x2(LogMel(STFT(audio)))",
          "narration": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Qwen2-Audio 7B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM).",
          "contrastTag": "Qwen2-Audio 7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen2-VL-2B-Instruct"
    ],
    "displayName": "Qwen2-VL-2B-Instruct",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Qwen2-VL-2B-Instruct (Qwen/Qwen2-VL-2B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2VLForConditionalGeneration (28 layers, D=1536; 912,202 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "qwen_qwen2_vl_2b_instruct_arch",
      "hidden": 1536,
      "layers": 28,
      "heads": 12,
      "kvHeads": 2,
      "intermediate": 8960,
      "vocab": 151936,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "Qwen/Qwen2-VL-7B-Instruct"
    ],
    "displayName": "Qwen2-VL-7B-Instruct",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Qwen2-VL-7B-Instruct (Qwen/Qwen2-VL-7B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2VLForConditionalGeneration (28 layers, D=3584; 284,497 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen2_vl_7b_instruct_arch",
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
      "Qwen/Qwen2.5-Omni-7B"
    ],
    "displayName": "Qwen2.5-Omni 7B",
    "extendsSubFamily": "multimodal.thinker_talker_omni",
    "curatedSummary": "Qwen2.5-Omni 7B (Qwen/Qwen2.5-Omni-7B) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Qwen2_5OmniModel (5 architectural stages, multi-stage latent tensor pipeline; 136,594 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen2_5_omni_7b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Thinker-Talker Omni",
        "tooltip": "Qwen2.5-Omni 7B (Qwen/Qwen2.5-Omni-7B) implements Thinker-Talker Omni Multimodal System (Qwen-Omni) via Qwen2_5OmniModel (5 architectural stages, multi-stage latent tensor pipeline; 136,594 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen2.5-Omni 7B Live Walkthrough",
          "narration": "Traces Qwen2.5-Omni 7B across Thinker-Talker Omni Multimodal System (Qwen-Omni) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen2_5_omni_7b_arc.spotlight",
          "title": "Qwen2.5-Omni 7B: NaViT / Dynamic Vision + Video Frame Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Merger(ViT(images_or_video))",
          "narration": "Extracts spatial-temporal patches from images and video frames synced to 3D TMRoPE timestamps. Configured on Qwen2.5-Omni 7B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VISION STREAM inside Thinker-Talker Omni Multimodal System (Qwen-Omni).",
          "contrastTag": "Qwen2.5-Omni 7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen2.5-VL-32B-Instruct"
    ],
    "displayName": "Qwen2.5-VL-32B-Instruct",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Qwen2.5-VL-32B-Instruct (Qwen/Qwen2.5-VL-32B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (64 layers, D=5120; 46,221 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen2_5_vl_32b_instruct_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 40,
      "kvHeads": 8,
      "intermediate": 27648,
      "vocab": 152064,
      "contextLength": 128000
    }
  }
])
