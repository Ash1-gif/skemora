import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "Lykon/dreamshaper-7"
    ],
    "displayName": "DreamShaper 7",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "DreamShaper 7 (Lykon/dreamshaper-7) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 902,816 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "lykon_dreamshaper_7_arch",
      "hidden": 768,
      "layers": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "512px (64 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers",
        "tooltip": "DreamShaper 7 (Lykon/dreamshaper-7) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 902,816 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DreamShaper 7 Live Walkthrough",
          "narration": "Traces DreamShaper 7 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lykon_dreamshaper_7_arch.spotlight",
          "title": "DreamShaper 7: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on DreamShaper 7 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "DreamShaper 7",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Lykon/dreamshaper-8"
    ],
    "displayName": "dreamshaper-8",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "dreamshaper-8 (Lykon/dreamshaper-8) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 77,962 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "lykon_dreamshaper_8_arch",
      "hidden": 768,
      "layers": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "512px (64 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers",
        "tooltip": "dreamshaper-8 (Lykon/dreamshaper-8) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 77,962 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "dreamshaper-8 Live Walkthrough",
          "narration": "Traces dreamshaper-8 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lykon_dreamshaper_8_arch.spotlight",
          "title": "dreamshaper-8: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on dreamshaper-8 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "dreamshaper-8",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "MiniMaxAI/MiniMax-H3-Image"
    ],
    "displayName": "MiniMax H3-Image",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "MiniMax H3-Image (MiniMaxAI/MiniMax-H3-Image) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via MiniMaxH3ImagePipeline (50 layers, D=5376; 1,112,612 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "minimaxai_minimax_h3_image_arch",
      "hidden": 5376,
      "layers": 50,
      "heads": 56
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "50 layers / 56 heads",
        "tooltip": "MiniMax H3-Image (MiniMaxAI/MiniMax-H3-Image) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via MiniMaxH3ImagePipeline (50 layers, D=5376; 1,112,612 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MiniMax H3-Image Live Walkthrough",
          "narration": "Traces MiniMax H3-Image across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (50 layers, D=5376)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "minimaxai_minimax_h3_ima.spotlight",
          "title": "MiniMax H3-Image: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on MiniMax H3-Image (D=5376).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "MiniMax H3-Image",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "MiniMaxAI/MiniMax-H3"
    ],
    "displayName": "MiniMax H3 (33B Audio-Video)",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "MiniMax H3 (33B Audio-Video) (MiniMaxAI/MiniMax-H3) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via MiniMaxH3ModularPipeline (50 layers, D=5376; 6,067,805 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "minimaxai_minimax_h3_arch",
      "hidden": 5376,
      "layers": 50,
      "heads": 56,
      "intermediate": 14336
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "50 layers / 56 heads",
        "tooltip": "MiniMax H3 (33B Audio-Video) (MiniMaxAI/MiniMax-H3) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via MiniMaxH3ModularPipeline (50 layers, D=5376; 6,067,805 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MiniMax H3 (33B Audio-Video) Live Walkthrough",
          "narration": "Traces MiniMax H3 (33B Audio-Video) across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (50 layers, D=5376)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "minimaxai_minimax_h3_arc.spotlight",
          "title": "MiniMax H3 (33B Audio-Video): CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on MiniMax H3 (33B Audio-Video) (D=5376).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "MiniMax H3 (33B Audio-Vi",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "OpenGVLab/internimage_xl_22kto1k_384"
    ],
    "displayName": "InternImage",
    "extendsSubFamily": "vision.modern_cnn",
    "curatedSummary": "InternImage (OpenGVLab/internimage_xl_22kto1k_384) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via InternImageModel (4 architectural stages, multi-stage latent tensor pipeline; 28 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "opengvlab_internimage_xl_22kto1k_384_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Modern Depthwise ConvNet",
        "tooltip": "InternImage (OpenGVLab/internimage_xl_22kto1k_384) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via InternImageModel (4 architectural stages, multi-stage latent tensor pipeline; 28 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "InternImage Live Walkthrough",
          "narration": "Traces InternImage across Modern Depthwise ConvNet (ConvNeXt / InternImage) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "opengvlab_internimage_xl.spotlight",
          "title": "InternImage: Patchify 4x4 Conv Stem + Channels-First LayerNorm",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = LayerNorm(Conv2d_4x4_s4(I))",
          "narration": "Replaces classic 7x7 stems with non-overlapping 4x4 strided convolutions matching ViT patchification. Configured on InternImage (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH STEM inside Modern Depthwise ConvNet (ConvNeXt / InternImage).",
          "contrastTag": "InternImage",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "PaddlePaddle/PP-DocLayoutV3_safetensors"
    ],
    "displayName": "PP-DocLayout V3 (Document Layout Analysis)",
    "extendsSubFamily": "vision.ocr_pipeline_models",
    "curatedSummary": "PP-DocLayout V3 (Document Layout Analysis) (PaddlePaddle/PP-DocLayoutV3_safetensors) implements Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout) via PPDocLayoutV3ForObjectDetection (1 layers, D=256; 311,161 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "paddlepaddle_pp_doclayoutv3_safetensors_arch",
      "hidden": 256,
      "layers": 1,
      "heads": 8,
      "intermediate": 1024
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "1 layers / 8 heads",
        "tooltip": "PP-DocLayout V3 (Document Layout Analysis) (PaddlePaddle/PP-DocLayoutV3_safetensors) implements Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout) via PPDocLayoutV3ForObjectDetection (1 layers, D=256; 311,161 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "PP-DocLayout V3 (Document Layout Analysis) Live Walkthrough",
          "narration": "Traces PP-DocLayout V3 (Document Layout Analysis) across Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout) (1 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "paddlepaddle_pp_doclayou.spotlight",
          "title": "PP-DocLayout V3 (Document Layout Analysis): Lightweight HGNetV2 / PP-LCNet Document Backbone",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_doc = LightweightConvStages(DewarpOrRawImg)",
          "narration": "Fast CPU/GPU document CNN extracting multi-scale line, formula, table, and layout glyph cues. Configured on PP-DocLayout V3 (Document Layout Analysis) (D=256).",
          "insightCallout": "Transforms activations along DOC BACKBONE inside Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout).",
          "contrastTag": "PP-DocLayout V3 (Documen",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "PekingU/rtdetr_r101vd_coco_o365"
    ],
    "displayName": "RT-DETR R101",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "RT-DETR R101 (PekingU/rtdetr_r101vd_coco_o365) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via RTDetrForObjectDetection (1 layers, D=256; 961,425 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "pekingu_rtdetr_r101vd_coco_o365_arch",
      "hidden": 256,
      "layers": 1,
      "heads": 8,
      "intermediate": 2048
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "1 layers / 8 heads",
        "tooltip": "RT-DETR R101 (PekingU/rtdetr_r101vd_coco_o365) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via RTDetrForObjectDetection (1 layers, D=256; 961,425 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "RT-DETR R101 Live Walkthrough",
          "narration": "Traces RT-DETR R101 across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (1 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "pekingu_rtdetr_r101vd_co.spotlight",
          "title": "RT-DETR R101: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on RT-DETR R101 (D=256).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "RT-DETR R101",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "PekingU/rtdetr_r50vd"
    ],
    "displayName": "RT-DETR",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "RT-DETR (PekingU/rtdetr_r50vd) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via RTDetrForObjectDetection (1 layers, D=256; 124,894 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "pekingu_rtdetr_r50vd_arch",
      "hidden": 256,
      "layers": 1,
      "heads": 8,
      "intermediate": 1024
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "1 layers / 8 heads",
        "tooltip": "RT-DETR (PekingU/rtdetr_r50vd) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via RTDetrForObjectDetection (1 layers, D=256; 124,894 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "RT-DETR Live Walkthrough",
          "narration": "Traces RT-DETR across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (1 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "pekingu_rtdetr_r50vd_arc.spotlight",
          "title": "RT-DETR: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on RT-DETR (D=256).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "RT-DETR",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "PixArt-alpha/PixArt-Sigma-XL-2-1024-MS"
    ],
    "displayName": "PixArt-Sigma",
    "extendsSubFamily": "vision.diffusion_class_dit",
    "curatedSummary": "PixArt-Sigma (PixArt-alpha/PixArt-Sigma-XL-2-1024-MS) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via PixArtSigmaPipeline (28 layers, D=4096; 6,211 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "pixart_alpha_pixart_sigma_xl_2_1024_ms_arch",
      "hidden": 4096,
      "layers": 28,
      "heads": 16,
      "vocab": 32128,
      "resolution": "128x128"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 16 heads",
        "tooltip": "PixArt-Sigma (PixArt-alpha/PixArt-Sigma-XL-2-1024-MS) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via PixArtSigmaPipeline (28 layers, D=4096; 6,211 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "PixArt-Sigma Live Walkthrough",
          "narration": "Traces PixArt-Sigma across Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) (28 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "pixart_alpha_pixart_sigm.spotlight",
          "title": "PixArt-Sigma: Timestep Sinusoid & Shared AdaLN-Zero MLP",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "(gamma, beta, alpha) = MLP(SiLU(t_emb + cond_emb))",
          "narration": "Synthesizes shared zero-initialized scale, shift, and residual gate parameters across DiT layers from timestep and class/text conditioning. Configured on PixArt-Sigma (D=4096).",
          "insightCallout": "Transforms activations along ADALN-ZERO inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina).",
          "contrastTag": "PixArt-Sigma",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "PixArt-alpha/PixArt-XL-2-1024-MS"
    ],
    "displayName": "PixArt-Alpha",
    "extendsSubFamily": "vision.diffusion_class_dit",
    "curatedSummary": "PixArt-Alpha (PixArt-alpha/PixArt-XL-2-1024-MS) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via PixArtAlphaPipeline (28 layers, D=4096; 2,812 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "pixart_alpha_pixart_xl_2_1024_ms_arch",
      "hidden": 4096,
      "layers": 28,
      "heads": 16,
      "vocab": 32128,
      "resolution": "128x128"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 16 heads",
        "tooltip": "PixArt-Alpha (PixArt-alpha/PixArt-XL-2-1024-MS) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via PixArtAlphaPipeline (28 layers, D=4096; 2,812 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "PixArt-Alpha Live Walkthrough",
          "narration": "Traces PixArt-Alpha across Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) (28 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "pixart_alpha_pixart_xl_2.spotlight",
          "title": "PixArt-Alpha: Timestep Sinusoid & Shared AdaLN-Zero MLP",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "(gamma, beta, alpha) = MLP(SiLU(t_emb + cond_emb))",
          "narration": "Synthesizes shared zero-initialized scale, shift, and residual gate parameters across DiT layers from timestep and class/text conditioning. Configured on PixArt-Alpha (D=4096).",
          "insightCallout": "Transforms activations along ADALN-ZERO inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina).",
          "contrastTag": "PixArt-Alpha",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen-Image-2.1"
    ],
    "displayName": "Qwen-Image 2.1",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Qwen-Image 2.1 (Qwen/Qwen-Image-2.1) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via QwenImage21Pipeline (32 layers, D=4096; 317,875 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen_image_2_1_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 32 heads",
        "tooltip": "Qwen-Image 2.1 (Qwen/Qwen-Image-2.1) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via QwenImage21Pipeline (32 layers, D=4096; 317,875 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen-Image 2.1 Live Walkthrough",
          "narration": "Traces Qwen-Image 2.1 across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen_image_2_1_arch.spotlight",
          "title": "Qwen-Image 2.1: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Qwen-Image 2.1 (D=4096).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Qwen-Image 2.1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen-Image-2512"
    ],
    "displayName": "Qwen-Image-2512",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Qwen-Image-2512 (Qwen/Qwen-Image-2512) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via QwenImagePipeline (28 layers, D=3584; 31,325 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "qwen_qwen_image_2512_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 24,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 128000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 24 heads (4 KV)",
        "tooltip": "Qwen-Image-2512 (Qwen/Qwen-Image-2512) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via QwenImagePipeline (28 layers, D=3584; 31,325 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen-Image-2512 Live Walkthrough",
          "narration": "Traces Qwen-Image-2512 across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (28 layers, D=3584)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen_image_2512_arc.spotlight",
          "title": "Qwen-Image-2512: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Qwen-Image-2512 (D=3584).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Qwen-Image-2512",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen-Image-Edit-2509"
    ],
    "displayName": "Qwen-Image-Edit-2509",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Qwen-Image-Edit-2509 (Qwen/Qwen-Image-Edit-2509) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via QwenImageEditPlusPipeline (28 layers, D=3584; 332,168 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen_image_edit_2509_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 24,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 128000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 24 heads (4 KV)",
        "tooltip": "Qwen-Image-Edit-2509 (Qwen/Qwen-Image-Edit-2509) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via QwenImageEditPlusPipeline (28 layers, D=3584; 332,168 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen-Image-Edit-2509 Live Walkthrough",
          "narration": "Traces Qwen-Image-Edit-2509 across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (28 layers, D=3584)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen_image_edit_250.spotlight",
          "title": "Qwen-Image-Edit-2509: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Qwen-Image-Edit-2509 (D=3584).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Qwen-Image-Edit-2509",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen-Image-Edit"
    ],
    "displayName": "Qwen-Image-Edit",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Qwen-Image-Edit (Qwen/Qwen-Image-Edit) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via QwenImageEditPipeline (28 layers, D=3584; 136,123 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen_image_edit_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 24,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 128000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 24 heads (4 KV)",
        "tooltip": "Qwen-Image-Edit (Qwen/Qwen-Image-Edit) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via QwenImageEditPipeline (28 layers, D=3584; 136,123 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen-Image-Edit Live Walkthrough",
          "narration": "Traces Qwen-Image-Edit across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (28 layers, D=3584)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen_image_edit_arc.spotlight",
          "title": "Qwen-Image-Edit: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Qwen-Image-Edit (D=3584).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Qwen-Image-Edit",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Qwen/Qwen-Image"
    ],
    "displayName": "Qwen-Image (20B)",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Qwen-Image (20B) (Qwen/Qwen-Image) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via QwenImagePipeline (28 layers, D=3584; 394,805 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "qwen_qwen_image_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 24,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 128000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "28 layers / 24 heads (4 KV)",
        "tooltip": "Qwen-Image (20B) (Qwen/Qwen-Image) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via QwenImagePipeline (28 layers, D=3584; 394,805 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Qwen-Image (20B) Live Walkthrough",
          "narration": "Traces Qwen-Image (20B) across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (28 layers, D=3584)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "qwen_qwen_image_arch.spotlight",
          "title": "Qwen-Image (20B): Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Qwen-Image (20B) (D=3584).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Qwen-Image (20B)",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "RunDiffusion/Juggernaut-XL-v9"
    ],
    "displayName": "Juggernaut XL v9",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Juggernaut XL v9 (RunDiffusion/Juggernaut-XL-v9) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (12 layers, D=768; 590,855 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "rundiffusion_juggernaut_xl_v9_arch",
      "hidden": 768,
      "layers": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "1024px (128 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers",
        "tooltip": "Juggernaut XL v9 (RunDiffusion/Juggernaut-XL-v9) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (12 layers, D=768; 590,855 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Juggernaut XL v9 Live Walkthrough",
          "narration": "Traces Juggernaut XL v9 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "rundiffusion_juggernaut_.spotlight",
          "title": "Juggernaut XL v9: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Juggernaut XL v9 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Juggernaut XL v9",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "SG161222/RealVisXL_V5.0"
    ],
    "displayName": "RealVisXL V5.0",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "RealVisXL V5.0 (SG161222/RealVisXL_V5.0) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (12 layers, D=768; 1,248,056 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "sg161222_realvisxl_v5_0_arch",
      "hidden": 768,
      "layers": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "1024px (128 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers",
        "tooltip": "RealVisXL V5.0 (SG161222/RealVisXL_V5.0) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (12 layers, D=768; 1,248,056 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "RealVisXL V5.0 Live Walkthrough",
          "narration": "Traces RealVisXL V5.0 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "sg161222_realvisxl_v5_0_.spotlight",
          "title": "RealVisXL V5.0: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on RealVisXL V5.0 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "RealVisXL V5.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "SG161222/Realistic_Vision_V5.1_noVAE"
    ],
    "displayName": "Realistic_Vision_V5.1_noVAE",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Realistic_Vision_V5.1_noVAE (SG161222/Realistic_Vision_V5.1_noVAE) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 200,695 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "sg161222_realistic_vision_v5_1_novae_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "512px (64 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "Realistic_Vision_V5.1_noVAE (SG161222/Realistic_Vision_V5.1_noVAE) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 200,695 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Realistic_Vision_V5.1_noVAE Live Walkthrough",
          "narration": "Traces Realistic_Vision_V5.1_noVAE across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "sg161222_realistic_visio.spotlight",
          "title": "Realistic_Vision_V5.1_noVAE: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Realistic_Vision_V5.1_noVAE (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Realistic_Vision_V5.1_no",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "SenseTime/deformable-detr"
    ],
    "displayName": "Deformable DETR",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "Deformable DETR (SenseTime/deformable-detr) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via DeformableDetrForObjectDetection (6 layers, D=256; 14,337 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "sensetime_deformable_detr_arch",
      "hidden": 256,
      "layers": 6,
      "heads": 8,
      "intermediate": 1024,
      "contextLength": 1024
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 8 heads",
        "tooltip": "Deformable DETR (SenseTime/deformable-detr) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via DeformableDetrForObjectDetection (6 layers, D=256; 14,337 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Deformable DETR Live Walkthrough",
          "narration": "Traces Deformable DETR across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (6 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "sensetime_deformable_det.spotlight",
          "title": "Deformable DETR: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on Deformable DETR (D=256).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "Deformable DETR",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Tencent-Hunyuan/HunyuanDiT-Diffusers"
    ],
    "displayName": "Hunyuan-DiT",
    "extendsSubFamily": "vision.diffusion_class_dit",
    "curatedSummary": "Hunyuan-DiT (Tencent-Hunyuan/HunyuanDiT-Diffusers) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via HunyuanDiTPipeline (24 layers, D=1408; 267 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "tencent_hunyuan_hunyuandit_diffusers_arch",
      "hidden": 1408,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 47020,
      "contextLength": 512,
      "resolution": "128x128"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "Hunyuan-DiT (Tencent-Hunyuan/HunyuanDiT-Diffusers) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via HunyuanDiTPipeline (24 layers, D=1408; 267 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Hunyuan-DiT Live Walkthrough",
          "narration": "Traces Hunyuan-DiT across Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) (24 layers, D=1408)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencent_hunyuan_hunyuand.spotlight",
          "title": "Hunyuan-DiT: Timestep Sinusoid & Shared AdaLN-Zero MLP",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "(gamma, beta, alpha) = MLP(SiLU(t_emb + cond_emb))",
          "narration": "Synthesizes shared zero-initialized scale, shift, and residual gate parameters across DiT layers from timestep and class/text conditioning. Configured on Hunyuan-DiT (D=1408).",
          "insightCallout": "Transforms activations along ADALN-ZERO inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina).",
          "contrastTag": "Hunyuan-DiT",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "TencentARC/PhotoMaker"
    ],
    "displayName": "PhotoMaker",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "PhotoMaker (TencentARC/PhotoMaker) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; 11,366 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tencentarc_photomaker_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent U-Net Diffusion",
        "tooltip": "PhotoMaker (TencentARC/PhotoMaker) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; 11,366 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "PhotoMaker Live Walkthrough",
          "narration": "Traces PhotoMaker across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (6 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencentarc_photomaker_ar.spotlight",
          "title": "PhotoMaker: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on PhotoMaker (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "PhotoMaker",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "TencentARC/t2i-adapter-canny-sdxl-1.0"
    ],
    "displayName": "T2I-Adapter",
    "extendsSubFamily": "vision.diffusion_spatial_control_adapters",
    "curatedSummary": "T2I-Adapter (TencentARC/t2i-adapter-canny-sdxl-1.0) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via T2IAdapter (4 architectural stages, multi-stage latent tensor pipeline; 2,652 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "tencentarc_t2i_adapter_canny_sdxl_1_0_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Zero-Conv Spatial Control &",
        "tooltip": "T2I-Adapter (TencentARC/t2i-adapter-canny-sdxl-1.0) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via T2IAdapter (4 architectural stages, multi-stage latent tensor pipeline; 2,652 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "T2I-Adapter Live Walkthrough",
          "narration": "Traces T2I-Adapter across Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencentarc_t2i_adapter_c.spotlight",
          "title": "T2I-Adapter: Spatial Hint Conv Embed (Canny / Depth / Pose)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_cond = ZeroConv(ConvDown_8x(HintImage))",
          "narration": "Downsamples pixel-space control signals (Canny edges, depth maps, OpenPose skeletons) into latent spatial resolution. Configured on T2I-Adapter (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HINT CONV inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I).",
          "contrastTag": "T2I-Adapter",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "TencentARC/t2iadapter_canny_sd14v1"
    ],
    "displayName": "t2iadapter_canny_sd14v1",
    "extendsSubFamily": "vision.diffusion_spatial_control_adapters",
    "curatedSummary": "t2iadapter_canny_sd14v1 (TencentARC/t2iadapter_canny_sd14v1) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via T2IAdapter (4 architectural stages, multi-stage latent tensor pipeline; 238 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "tencentarc_t2iadapter_canny_sd14v1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Zero-Conv Spatial Control &",
        "tooltip": "t2iadapter_canny_sd14v1 (TencentARC/t2iadapter_canny_sd14v1) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via T2IAdapter (4 architectural stages, multi-stage latent tensor pipeline; 238 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "t2iadapter_canny_sd14v1 Live Walkthrough",
          "narration": "Traces t2iadapter_canny_sd14v1 across Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tencentarc_t2iadapter_ca.spotlight",
          "title": "t2iadapter_canny_sd14v1: Spatial Hint Conv Embed (Canny / Depth / Pose)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_cond = ZeroConv(ConvDown_8x(HintImage))",
          "narration": "Downsamples pixel-space control signals (Canny edges, depth maps, OpenPose skeletons) into latent spatial resolution. Configured on t2iadapter_canny_sd14v1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HINT CONV inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I).",
          "contrastTag": "t2iadapter_canny_sd14v1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Tongyi-MAI/Z-Image-Turbo"
    ],
    "displayName": "Z-Image Turbo",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Z-Image Turbo is a distilled 6B single-stream Diffusion Transformer (36 layers, D=2560, 32 heads) pairing Qwen3-4B prompt embeddings with 16-channel flow latents for sub-second 8-step photorealistic image synthesis.",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "tongyi_mai_z_image_turbo_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 9728,
      "vocab": 151936,
      "contextLength": 40960,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "36 S3-DiT / 32 Q (8 KV)",
        "tooltip": "Z-Image Turbo is a distilled 6B single-stream Diffusion Transformer (36 layers, D=2560, 32 heads) pairing Qwen3-4B prompt embeddings with 16-channel flow latents for sub-second 8-step photorealistic image synthesis."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Z-Image Turbo Live Walkthrough",
          "narration": "Traces Z-Image Turbo across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (36 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tongyi_mai_z_image_turbo.spotlight",
          "title": "Z-Image Turbo: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Z-Image Turbo (D=2560).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Z-Image Turbo",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Ultralytics/YOLO11"
    ],
    "displayName": "YOLO11",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "YOLO11 (Ultralytics/YOLO11) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 44,479 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ultralytics_yolo11_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Set-Prediction Object",
        "tooltip": "YOLO11 (Ultralytics/YOLO11) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 44,479 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "YOLO11 Live Walkthrough",
          "narration": "Traces YOLO11 across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ultralytics_yolo11_arch.spotlight",
          "title": "YOLO11: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLO11 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "YOLO11",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Ultralytics/YOLO26"
    ],
    "displayName": "YOLO26",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "YOLO26 (Ultralytics/YOLO26) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 31,198 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ultralytics_yolo26_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Set-Prediction Object",
        "tooltip": "YOLO26 (Ultralytics/YOLO26) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 31,198 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "YOLO26 Live Walkthrough",
          "narration": "Traces YOLO26 across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ultralytics_yolo26_arch.spotlight",
          "title": "YOLO26: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLO26 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "YOLO26",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Ultralytics/YOLOv5"
    ],
    "displayName": "YOLOv5",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "YOLOv5 (Ultralytics/YOLOv5) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 3,486 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ultralytics_yolov5_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Set-Prediction Object",
        "tooltip": "YOLOv5 (Ultralytics/YOLOv5) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 3,486 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "YOLOv5 Live Walkthrough",
          "narration": "Traces YOLOv5 across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ultralytics_yolov5_arch.spotlight",
          "title": "YOLOv5: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLOv5 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "YOLOv5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Ultralytics/YOLOv8"
    ],
    "displayName": "YOLOv8 / YOLO11 / YOLO26 (Ultralytics)",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "YOLOv8 / YOLO11 / YOLO26 (Ultralytics) (Ultralytics/YOLOv8) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 104,936 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ultralytics_yolov8_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Set-Prediction Object",
        "tooltip": "YOLOv8 / YOLO11 / YOLO26 (Ultralytics) (Ultralytics/YOLOv8) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 104,936 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "YOLOv8 / YOLO11 / YOLO26 (Ultralytics) Live Walkthrough",
          "narration": "Traces YOLOv8 / YOLO11 / YOLO26 (Ultralytics) across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ultralytics_yolov8_arch.spotlight",
          "title": "YOLOv8 / YOLO11 / YOLO26 (Ultralytics): Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLOv8 / YOLO11 / YOLO26 (Ultralytics) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "YOLOv8 / YOLO11 / YOLO26",
          "importance": 3
        }
      }
    ]
  }
])
