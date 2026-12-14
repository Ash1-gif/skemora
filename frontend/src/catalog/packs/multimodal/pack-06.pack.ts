import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "openflamingo/OpenFlamingo-9B-vitl-mpt7b"
    ],
    "displayName": "OpenFlamingo 9B",
    "extendsSubFamily": "multimodal.perceiver_resampler",
    "curatedSummary": "OpenFlamingo 9B (openflamingo/OpenFlamingo-9B-vitl-mpt7b) implements Perceiver / Flamingo Latent Resampler VLM via Perceiver / Flamingo Latent (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "openflamingo_openflamingo_9b_vitl_mpt7b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Perceiver / Flamingo Latent",
        "tooltip": "OpenFlamingo 9B (openflamingo/OpenFlamingo-9B-vitl-mpt7b) implements Perceiver / Flamingo Latent Resampler VLM via Perceiver / Flamingo Latent (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "OpenFlamingo 9B Live Walkthrough",
          "narration": "Traces OpenFlamingo 9B across Perceiver / Flamingo Latent Resampler VLM (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openflamingo_openflaming.spotlight",
          "title": "OpenFlamingo 9B: Variable-Resolution Vision / Video Frame Patch Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_0 = FramePatches(Images_or_Video)",
          "narration": "Extracts patch grids from arbitrary numbers of multi-image or multi-frame video inputs. Configured on OpenFlamingo 9B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-FRAME STEM inside Perceiver / Flamingo Latent Resampler VLM.",
          "contrastTag": "OpenFlamingo 9B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "rednote-hilab/dots.ocr"
    ],
    "displayName": "dots.ocr",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "dots.ocr (rednote-hilab/dots.ocr) implements Spatial-Merger / Pixel-Unshuffle VLM via DotsOCRForCausalLM (28 layers, D=1536; 64,578 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "rednote_hilab_dots_ocr_arch",
      "hidden": 1536,
      "layers": 28,
      "heads": 12,
      "kvHeads": 2,
      "intermediate": 8960,
      "vocab": 151936,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "rhymes-ai/Aria"
    ],
    "displayName": "Aria (MoE VLM)",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Aria (MoE VLM) (rhymes-ai/Aria) implements Spatial-Merger / Pixel-Unshuffle VLM via AriaForConditionalGeneration (28 layers, D=2560; 19,921 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "rhymes_ai_aria_arch",
      "hidden": 2560,
      "layers": 28,
      "heads": 20,
      "kvHeads": 20,
      "intermediate": 1664,
      "vocab": 100352,
      "contextLength": 65536,
      "experts": 64,
      "activeExperts": 6,
      "resolution": "980x980"
    }
  },
  {
    "repoIds": [
      "sentence-transformers/clip-ViT-B-32"
    ],
    "displayName": "clip-ViT-B-32",
    "extendsSubFamily": "multimodal.dual_contrastive",
    "curatedSummary": "clip-ViT-B-32 (sentence-transformers/clip-ViT-B-32) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via Symmetric Dual-Tower Contrastive (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "sentence_transformers_clip_vit_b_32_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Symmetric Dual-Tower",
        "tooltip": "clip-ViT-B-32 (sentence-transformers/clip-ViT-B-32) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via Symmetric Dual-Tower Contrastive (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "clip-ViT-B-32 Live Walkthrough",
          "narration": "Traces clip-ViT-B-32 across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "sentence_transformers_cl.spotlight",
          "title": "clip-ViT-B-32: Vision Patch Conv & Spatial Pos Embed (ViT)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
          "narration": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on clip-ViT-B-32 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP).",
          "contrastTag": "clip-ViT-B-32",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "showlab/ShowUI-2B"
    ],
    "displayName": "ShowUI-2B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "ShowUI-2B (showlab/ShowUI-2B) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2VLForConditionalGeneration (28 layers, D=1536; 1,661 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "showlab_showui_2b_arch",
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
      "showlab/show-o"
    ],
    "displayName": "Show-o",
    "extendsSubFamily": "multimodal.unified_any_to_any",
    "curatedSummary": "Show-o (showlab/show-o) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Showo (4 architectural stages, multi-stage latent tensor pipeline; 2,592 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "showlab_show_o_arch",
      "vocab": 58498
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Discrete Any-to-Any",
        "tooltip": "Show-o (showlab/show-o) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Showo (4 architectural stages, multi-stage latent tensor pipeline; 2,592 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Show-o Live Walkthrough",
          "narration": "Traces Show-o across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "showlab_show_o_arch.spotlight",
          "title": "Show-o: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
          "narration": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on Show-o (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4).",
          "contrastTag": "Show-o",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stepfun-ai/GOT-OCR2_0"
    ],
    "displayName": "GOT-OCR 2.0",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "GOT-OCR 2.0 (stepfun-ai/GOT-OCR2_0) implements Spatial-Merger / Pixel-Unshuffle VLM via GOTQwenForCausalLM (24 layers, D=1024; 106,650 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "stepfun_ai_got_ocr2_0_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "kvHeads": 16,
      "intermediate": 2816,
      "vocab": 151860,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "tencent/Hy4"
    ],
    "displayName": "Tencent Hy4 770B-A49B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Tencent Hy4 770B-A49B (tencent/Hy4) implements Spatial-Merger / Pixel-Unshuffle VLM via HYV4VLForConditionalGeneration (78 layers, D=6144; 11,885 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tencent_hy4_arch",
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
      "thinkingmachines/Inkling"
    ],
    "displayName": "P2 (Gallery)",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "P2 (Gallery) (thinkingmachines/Inkling) implements Spatial-Merger / Pixel-Unshuffle VLM via InklingForConditionalGeneration (66 layers, D=6144; 128,422 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "thinkingmachines_inkling_arch",
      "hidden": 6144,
      "layers": 66,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 3072,
      "vocab": 201024,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "unsloth/gemma-3-4b-it-GGUF"
    ],
    "displayName": "gemma-3-4b-it-GGUF",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "gemma-3-4b-it-GGUF (unsloth/gemma-3-4b-it-GGUF) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via Gemma3ForConditionalGeneration (34 layers, D=2560; 195,424 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "unsloth_gemma_3_4b_it_gguf_arch",
      "hidden": 2560,
      "layers": 34,
      "heads": 8,
      "kvHeads": 4,
      "intermediate": 10240,
      "vocab": 262208,
      "contextLength": 131072,
      "resolution": "896x896"
    }
  },
  {
    "repoIds": [
      "vidore/colpali-v1.2"
    ],
    "displayName": "ColPali v1.2",
    "extendsSubFamily": "multimodal.late_interaction_retrieval",
    "curatedSummary": "ColPali v1.2 (vidore/colpali-v1.2) implements Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) via Visual Document Multi-Vector (4 architectural stages, multi-stage latent tensor pipeline; 9,458 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "vidore_colpali_v1_2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Visual Document Multi-Vector",
        "tooltip": "ColPali v1.2 (vidore/colpali-v1.2) implements Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) via Visual Document Multi-Vector (4 architectural stages, multi-stage latent tensor pipeline; 9,458 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ColPali v1.2 Live Walkthrough",
          "narration": "Traces ColPali v1.2 across Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "vidore_colpali_v1_2_arch.spotlight",
          "title": "ColPali v1.2: Document Page VLM Encoder Backbone (PaliGemma / Qwen2-VL)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_doc_p = PatchVisionEncoder(DocumentPageImage)",
          "narration": "Encodes full PDF/document pages directly as raw high-res images preserving tables, equations, and figures without OCR. Configured on ColPali v1.2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PAGE VLM BACKBONE inside Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT).",
          "contrastTag": "ColPali v1.2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "vidore/colpali-v1.3"
    ],
    "displayName": "colpali-v1.3",
    "extendsSubFamily": "multimodal.late_interaction_retrieval",
    "curatedSummary": "colpali-v1.3 (vidore/colpali-v1.3) implements Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) via Visual Document Multi-Vector (4 architectural stages, multi-stage latent tensor pipeline; 8,850 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "vidore_colpali_v1_3_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Visual Document Multi-Vector",
        "tooltip": "colpali-v1.3 (vidore/colpali-v1.3) implements Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) via Visual Document Multi-Vector (4 architectural stages, multi-stage latent tensor pipeline; 8,850 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "colpali-v1.3 Live Walkthrough",
          "narration": "Traces colpali-v1.3 across Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "vidore_colpali_v1_3_arch.spotlight",
          "title": "colpali-v1.3: Document Page VLM Encoder Backbone (PaliGemma / Qwen2-VL)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_doc_p = PatchVisionEncoder(DocumentPageImage)",
          "narration": "Encodes full PDF/document pages directly as raw high-res images preserving tables, equations, and figures without OCR. Configured on colpali-v1.3 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PAGE VLM BACKBONE inside Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT).",
          "contrastTag": "colpali-v1.3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "vidore/colqwen2-v1.0"
    ],
    "displayName": "ColQwen2",
    "extendsSubFamily": "multimodal.late_interaction_retrieval",
    "curatedSummary": "ColQwen2 (vidore/colqwen2-v1.0) implements Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) via Visual Document Multi-Vector (4 architectural stages, multi-stage latent tensor pipeline; 48,347 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "vidore_colqwen2_v1_0_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Visual Document Multi-Vector",
        "tooltip": "ColQwen2 (vidore/colqwen2-v1.0) implements Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) via Visual Document Multi-Vector (4 architectural stages, multi-stage latent tensor pipeline; 48,347 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ColQwen2 Live Walkthrough",
          "narration": "Traces ColQwen2 across Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "vidore_colqwen2_v1_0_arc.spotlight",
          "title": "ColQwen2: Document Page VLM Encoder Backbone (PaliGemma / Qwen2-VL)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_doc_p = PatchVisionEncoder(DocumentPageImage)",
          "narration": "Encodes full PDF/document pages directly as raw high-res images preserving tables, equations, and figures without OCR. Configured on ColQwen2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PAGE VLM BACKBONE inside Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT).",
          "contrastTag": "ColQwen2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "vikhyatk/moondream2"
    ],
    "displayName": "Moondream2",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "Moondream2 (vikhyatk/moondream2) implements Spatial-Merger / Pixel-Unshuffle VLM via HfMoondream (3 architectural stages, multi-stage latent tensor pipeline; 1,971,721 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "vikhyatk_moondream2_arch"
    }
  },
  {
    "repoIds": [
      "vikp/surya_rec2"
    ],
    "displayName": "Surya OCR",
    "extendsSubFamily": "multimodal.vision_encoder_decoder",
    "curatedSummary": "Surya OCR (vikp/surya_rec2) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via OCREncoderDecoderModel (12 layers, D=1280; 36,998 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "vikp_surya_rec2_arch",
      "hidden": 1280,
      "layers": 12,
      "heads": 16,
      "kvHeads": 4,
      "intermediate": 5120,
      "vocab": 256
    }
  },
  {
    "repoIds": [
      "vikp/texify"
    ],
    "displayName": "Texify",
    "extendsSubFamily": "multimodal.vision_encoder_decoder",
    "curatedSummary": "Texify (vikp/texify) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via VisionEncoderDecoderModel (3 architectural stages, multi-stage latent tensor pipeline; 27,620 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "vikp_texify_arch"
    }
  },
  {
    "repoIds": [
      "xai-org/grok-2"
    ],
    "displayName": "Grok 2.5 270B",
    "extendsSubFamily": "multimodal.image_prefix_captioner",
    "curatedSummary": "Grok 2.5 270B (xai-org/grok-2) implements Visual-Prefix Causal Text Decoder (GIT) via Grok1ForCausalLM (64 layers, D=8192; 3,333 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "xai_org_grok_2_arch",
      "hidden": 8192,
      "layers": 64,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 32768,
      "vocab": 131072,
      "contextLength": 131072,
      "experts": 8,
      "activeExperts": 2
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "64 layers / 64 heads (8 KV)",
        "tooltip": "Grok 2.5 270B (xai-org/grok-2) implements Visual-Prefix Causal Text Decoder (GIT) via Grok1ForCausalLM (64 layers, D=8192; 3,333 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Grok 2.5 270B Live Walkthrough",
          "narration": "Traces Grok 2.5 270B across Visual-Prefix Causal Text Decoder (GIT) (64 layers, D=8192)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "xai_org_grok_2_arch.spotlight",
          "title": "Grok 2.5 270B: CLIP / Florence Visual Patch Embedder & Projection",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_tok = Proj(ImagePatches) + SpatialTempEmb",
          "narration": "Extracts grid visual tokens plus optional video frame temporal embeddings into unified dimension D. Configured on Grok 2.5 270B (D=8192).",
          "insightCallout": "Transforms activations along IMAGE PREFIX inside Visual-Prefix Causal Text Decoder (GIT).",
          "contrastTag": "Grok 2.5 270B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "xlangai/OpenCUA-7B"
    ],
    "displayName": "OpenCUA-7B",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "OpenCUA-7B (xlangai/OpenCUA-7B) implements Spatial-Merger / Pixel-Unshuffle VLM via OpenCUAForConditionalGeneration (28 layers, D=3584; 13,141 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "xlangai_opencua_7b_arch",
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
      "zai-org/GLM-4.5V"
    ],
    "displayName": "GLM-4.5V",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "GLM-4.5V (zai-org/GLM-4.5V) implements Spatial-Merger / Pixel-Unshuffle VLM via Glm4vMoeForConditionalGeneration (46 layers, D=4096; 18,170 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "zai_org_glm_4_5v_arch",
      "hidden": 4096,
      "layers": 46,
      "heads": 96,
      "kvHeads": 8,
      "intermediate": 10944,
      "vocab": 151552,
      "contextLength": 65536,
      "experts": 128,
      "activeExperts": 8,
      "resolution": "336x336"
    }
  },
  {
    "repoIds": [
      "zai-org/GLM-5.3-Flash"
    ],
    "displayName": "P0 (Flagship)",
    "extendsSubFamily": "multimodal.spatial_merger_vlm",
    "curatedSummary": "P0 (Flagship) (zai-org/GLM-5.3-Flash) implements Spatial-Merger / Pixel-Unshuffle VLM via Glm5NextForConditionalGeneration (45 layers, D=4096; 4,476,364 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "zai_org_glm_5_3_flash_arch",
      "hidden": 4096,
      "layers": 45,
      "heads": 64,
      "kvHeads": 64,
      "intermediate": 12288,
      "vocab": 154880,
      "contextLength": 1048576,
      "experts": 288,
      "activeExperts": 8,
      "resolution": "448x448"
    }
  },
  {
    "repoIds": [
      "zai-org/cogvlm2-llama3-chat-19B"
    ],
    "displayName": "CogVLM2 Llama3 19B",
    "extendsSubFamily": "multimodal.token_fusion_mlp",
    "curatedSummary": "CogVLM2 Llama3 19B (zai-org/cogvlm2-llama3-chat-19B) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via CogVLMForCausalLM (32 layers, D=4096; 6,813 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "zai_org_cogvlm2_llama3_chat_19b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "intermediate": 14336,
      "vocab": 128256,
      "contextLength": 8192,
      "resolution": "1344x1344"
    }
  }
])
