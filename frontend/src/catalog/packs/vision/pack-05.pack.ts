import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "google/efficientnet-b7"
    ],
    "displayName": "EfficientNet-B7",
    "extendsSubFamily": "vision.mobile_inverted_cnn",
    "curatedSummary": "EfficientNet-B7 (google/efficientnet-b7) implements Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) via EfficientNetForImageClassification (4 architectural stages, D=2560; 11,627 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_efficientnet_b7_arch",
      "hidden": 2560,
      "resolution": "600x600"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Depthwise Separable",
        "tooltip": "EfficientNet-B7 (google/efficientnet-b7) implements Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) via EfficientNetForImageClassification (4 architectural stages, D=2560; 11,627 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "EfficientNet-B7 Live Walkthrough",
          "narration": "Traces EfficientNet-B7 across Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) (4 architectural stages, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_efficientnet_b7_a.spotlight",
          "title": "EfficientNet-B7: Edge 3x3 Depthwise Stem & Channel Expand",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = Hardswish(BN(Conv3x3_s2(I)))",
          "narration": "Lightweight initial convolution designed for mobile & microcontroller power budgets. Configured on EfficientNet-B7 (D=2560).",
          "insightCallout": "Transforms activations along MOBILE STEM inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet).",
          "contrastTag": "EfficientNet-B7",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/mobilenet_v1_1.0_224"
    ],
    "displayName": "MobileNetV1",
    "extendsSubFamily": "vision.mobile_inverted_cnn",
    "curatedSummary": "MobileNetV1 (google/mobilenet_v1_1.0_224) implements Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) via MobileNetV1ForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 3,217 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_mobilenet_v1_1_0_224_arch",
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Depthwise Separable / Mobile",
        "tooltip": "MobileNetV1 (google/mobilenet_v1_1.0_224) implements Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) via MobileNetV1ForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 3,217 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MobileNetV1 Live Walkthrough",
          "narration": "Traces MobileNetV1 across Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_mobilenet_v1_1_0_.spotlight",
          "title": "MobileNetV1: Edge 3x3 Depthwise Stem & Channel Expand",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = Hardswish(BN(Conv3x3_s2(I)))",
          "narration": "Lightweight initial convolution designed for mobile & microcontroller power budgets. Configured on MobileNetV1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MOBILE STEM inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet).",
          "contrastTag": "MobileNetV1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/mobilenet_v2_1.0_224"
    ],
    "displayName": "MobileNetV2",
    "extendsSubFamily": "vision.mobile_inverted_cnn",
    "curatedSummary": "MobileNetV2 (google/mobilenet_v2_1.0_224) implements Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) via MobileNetV2ForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 127,247 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_mobilenet_v2_1_0_224_arch",
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Depthwise Separable / Mobile",
        "tooltip": "MobileNetV2 (google/mobilenet_v2_1.0_224) implements Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) via MobileNetV2ForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 127,247 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MobileNetV2 Live Walkthrough",
          "narration": "Traces MobileNetV2 across Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_mobilenet_v2_1_0_.spotlight",
          "title": "MobileNetV2: Edge 3x3 Depthwise Stem & Channel Expand",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = Hardswish(BN(Conv3x3_s2(I)))",
          "narration": "Lightweight initial convolution designed for mobile & microcontroller power budgets. Configured on MobileNetV2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MOBILE STEM inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet).",
          "contrastTag": "MobileNetV2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/owlv2-base-patch16-ensemble"
    ],
    "displayName": "OWLv2",
    "extendsSubFamily": "vision.open_vocab_detection",
    "curatedSummary": "OWLv2 (google/owlv2-base-patch16-ensemble) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via Owlv2ForObjectDetection (4 architectural stages, multi-stage latent tensor pipeline; 1,204,555 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_owlv2_base_patch16_ensemble_arch",
      "resolution": "960x960"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Open-Vocabulary Grounding",
        "tooltip": "OWLv2 (google/owlv2-base-patch16-ensemble) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via Owlv2ForObjectDetection (4 architectural stages, multi-stage latent tensor pipeline; 1,204,555 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "OWLv2 Live Walkthrough",
          "narration": "Traces OWLv2 across Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_owlv2_base_patch1.spotlight",
          "title": "OWLv2: Multi-Scale Vision Encoder & Spatial Features",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = Backbone_ViT_Swin(I)",
          "narration": "Extracts dense visual region embeddings across scales. Configured on OWLv2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along VISION ENC inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2).",
          "contrastTag": "OWLv2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/owlvit-base-patch32"
    ],
    "displayName": "OWL-ViT",
    "extendsSubFamily": "vision.open_vocab_detection",
    "curatedSummary": "OWL-ViT (google/owlvit-base-patch32) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via OwlViTForObjectDetection (12 layers, D=512; 135,582 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_owlvit_base_patch32_arch",
      "hidden": 512,
      "layers": 12,
      "heads": 8,
      "intermediate": 2048,
      "vocab": 49408,
      "contextLength": 16,
      "resolution": "768x768"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 8 heads",
        "tooltip": "OWL-ViT (google/owlvit-base-patch32) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via OwlViTForObjectDetection (12 layers, D=512; 135,582 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "OWL-ViT Live Walkthrough",
          "narration": "Traces OWL-ViT across Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) (12 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_owlvit_base_patch.spotlight",
          "title": "OWL-ViT: Multi-Scale Vision Encoder & Spatial Features",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = Backbone_ViT_Swin(I)",
          "narration": "Extracts dense visual region embeddings across scales. Configured on OWL-ViT (D=512).",
          "insightCallout": "Transforms activations along VISION ENC inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2).",
          "contrastTag": "OWL-ViT",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/siglip-base-patch16-224"
    ],
    "displayName": "siglip-base-patch16-224",
    "extendsSubFamily": "vision.siglip_naflex_pooler",
    "curatedSummary": "siglip-base-patch16-224 (google/siglip-base-patch16-224) implements SigLIP NaFlex & Attention-Pool Vision Encoder via SiglipModel (3 architectural stages, D=768; 793,950 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_siglip_base_patch16_224_arch",
      "hidden": 768,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 32000
    }
  },
  {
    "repoIds": [
      "google/siglip-so400m-patch14-384"
    ],
    "displayName": "SigLIP SO400M",
    "extendsSubFamily": "vision.siglip_naflex_pooler",
    "curatedSummary": "SigLIP SO400M (google/siglip-so400m-patch14-384) implements SigLIP NaFlex & Attention-Pool Vision Encoder via SiglipModel (27 layers, D=1152; 1,010,069 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_siglip_so400m_patch14_384_arch",
      "hidden": 1152,
      "layers": 27,
      "heads": 16,
      "intermediate": 4304,
      "resolution": "384x384"
    }
  },
  {
    "repoIds": [
      "google/siglip2-base-patch16-224"
    ],
    "displayName": "SigLIP 2 Base",
    "extendsSubFamily": "vision.siglip_naflex_pooler",
    "curatedSummary": "SigLIP 2 Base (google/siglip2-base-patch16-224) implements SigLIP NaFlex & Attention-Pool Vision Encoder via SigLIP NaFlex & Attention-Pool (3 architectural stages, multi-stage latent tensor pipeline; 1,458,524 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_siglip2_base_patch16_224_arch",
      "vocab": 256000
    }
  },
  {
    "repoIds": [
      "google/siglip2-so400m-patch14-384"
    ],
    "displayName": "SigLIP 2 SO400M",
    "extendsSubFamily": "vision.siglip_naflex_pooler",
    "curatedSummary": "SigLIP 2 SO400M (google/siglip2-so400m-patch14-384) implements SigLIP NaFlex & Attention-Pool Vision Encoder via SigLIP NaFlex & Attention-Pool (27 layers, D=1152; 586,018 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_siglip2_so400m_patch14_384_arch",
      "hidden": 1152,
      "layers": 27,
      "heads": 16,
      "intermediate": 4304,
      "vocab": 256000,
      "resolution": "384x384"
    }
  },
  {
    "repoIds": [
      "google/vit-base-patch16-224"
    ],
    "displayName": "ViT Base Patch16",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "ViT Base Patch16 (google/vit-base-patch16-224) implements Isotropic Patch Vision Transformer (ViT) via ViTForImageClassification (12 layers, D=768; 6,925,077 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "google_vit_base_patch16_224_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "resolution": "224x224"
    }
  },
  {
    "repoIds": [
      "guozinan/PuLID"
    ],
    "displayName": "PuLID",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "PuLID (guozinan/PuLID) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "guozinan_pulid_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent U-Net Diffusion",
        "tooltip": "PuLID (guozinan/PuLID) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "PuLID Live Walkthrough",
          "narration": "Traces PuLID across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (6 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "guozinan_pulid_arch.spotlight",
          "title": "PuLID: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on PuLID (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "PuLID",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "h94/IP-Adapter"
    ],
    "displayName": "IP-Adapter",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "IP-Adapter (h94/IP-Adapter) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "h94_ip_adapter_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent U-Net Diffusion",
        "tooltip": "IP-Adapter (h94/IP-Adapter) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "IP-Adapter Live Walkthrough",
          "narration": "Traces IP-Adapter across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (6 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "h94_ip_adapter_arch.spotlight",
          "title": "IP-Adapter: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on IP-Adapter (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "IP-Adapter",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "hustvl/yolos-base"
    ],
    "displayName": "yolos-base",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "yolos-base (hustvl/yolos-base) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via YolosForObjectDetection (12 layers, D=768; 3,802 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "hustvl_yolos_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "resolution": "800x800"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "yolos-base (hustvl/yolos-base) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via YolosForObjectDetection (12 layers, D=768; 3,802 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "yolos-base Live Walkthrough",
          "narration": "Traces yolos-base across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "hustvl_yolos_base_arch.spotlight",
          "title": "yolos-base: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on yolos-base (D=768).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "yolos-base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "hustvl/yolos-small"
    ],
    "displayName": "YOLOS Small",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "YOLOS Small (hustvl/yolos-small) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via YolosForObjectDetection (12 layers, D=384; 760,799 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "hustvl_yolos_small_arch",
      "hidden": 384,
      "layers": 12,
      "heads": 6,
      "intermediate": 1536,
      "resolution": "512x512"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 6 heads",
        "tooltip": "YOLOS Small (hustvl/yolos-small) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via YolosForObjectDetection (12 layers, D=384; 760,799 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "YOLOS Small Live Walkthrough",
          "narration": "Traces YOLOS Small across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (12 layers, D=384)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "hustvl_yolos_small_arch.spotlight",
          "title": "YOLOS Small: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLOS Small (D=384).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "YOLOS Small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ideogram-ai/Ideogram-4.6-dev"
    ],
    "displayName": "Ideogram 4.6 Dev",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Ideogram 4.6 Dev (ideogram-ai/Ideogram-4.6-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 6,432 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ideogram_ai_ideogram_4_6_dev_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "Ideogram 4.6 Dev (ideogram-ai/Ideogram-4.6-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; 6,432 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Ideogram 4.6 Dev Live Walkthrough",
          "narration": "Traces Ideogram 4.6 Dev across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ideogram_ai_ideogram_4_6.spotlight",
          "title": "Ideogram 4.6 Dev: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Ideogram 4.6 Dev (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Ideogram 4.6 Dev",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "inclusionAI/AI-Transparency"
    ],
    "displayName": "Ling 3.0 Flash",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Ling 3.0 Flash (inclusionAI/AI-Transparency) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "inclusionai_ai_transparency_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "Ling 3.0 Flash (inclusionAI/AI-Transparency) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Ling 3.0 Flash Live Walkthrough",
          "narration": "Traces Ling 3.0 Flash across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "inclusionai_ai_transpare.spotlight",
          "title": "Ling 3.0 Flash: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Ling 3.0 Flash (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Ling 3.0 Flash",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "jameslahm/yoloe"
    ],
    "displayName": "YOLOE",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "YOLOE (jameslahm/yoloe) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 19,065 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "jameslahm_yoloe_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Set-Prediction Object",
        "tooltip": "YOLOE (jameslahm/yoloe) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 19,065 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "YOLOE Live Walkthrough",
          "narration": "Traces YOLOE across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "jameslahm_yoloe_arch.spotlight",
          "title": "YOLOE: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLOE (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "YOLOE",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "jameslahm/yolov10x"
    ],
    "displayName": "YOLOv10",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "YOLOv10 (jameslahm/yolov10x) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 305 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "jameslahm_yolov10x_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Set-Prediction Object",
        "tooltip": "YOLOv10 (jameslahm/yolov10x) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 305 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "YOLOv10 Live Walkthrough",
          "narration": "Traces YOLOv10 across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "jameslahm_yolov10x_arch.spotlight",
          "title": "YOLOv10: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLOv10 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "YOLOv10",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "kandinsky-community/kandinsky-2-2-decoder"
    ],
    "displayName": "Kandinsky 2.2",
    "extendsSubFamily": "vision.diffusion_prior_cascade_unclip",
    "curatedSummary": "Kandinsky 2.2 (kandinsky-community/kandinsky-2-2-decoder) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via KandinskyV22Pipeline (3 layers, D=768; 1,633 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "kandinsky_community_kandinsky_2_2_decoder_arch",
      "hidden": 768,
      "layers": 3,
      "resolution": "64x64"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3 layers",
        "tooltip": "Kandinsky 2.2 (kandinsky-community/kandinsky-2-2-decoder) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via KandinskyV22Pipeline (3 layers, D=768; 1,633 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Kandinsky 2.2 Live Walkthrough",
          "narration": "Traces Kandinsky 2.2 across Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) (3 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kandinsky_community_kand.spotlight",
          "title": "Kandinsky 2.2: CLIP Text Prompt Encoder & Token Projection",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = CLIP_Text(prompt)",
          "narration": "Encodes input text tokens into the shared CLIP text-image latent manifold. Configured on Kandinsky 2.2 (D=768).",
          "insightCallout": "Transforms activations along CLIP TEXT inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen).",
          "contrastTag": "Kandinsky 2.2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "kandinsky-community/kandinsky-3"
    ],
    "displayName": "Kandinsky 3.0",
    "extendsSubFamily": "vision.diffusion_prior_cascade_unclip",
    "curatedSummary": "Kandinsky 3.0 (kandinsky-community/kandinsky-3) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via Kandinsky3Pipeline (32 layers, D=4096; 345 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "kandinsky_community_kandinsky_3_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 16,
      "vocab": 32128,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 16 heads",
        "tooltip": "Kandinsky 3.0 (kandinsky-community/kandinsky-3) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via Kandinsky3Pipeline (32 layers, D=4096; 345 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Kandinsky 3.0 Live Walkthrough",
          "narration": "Traces Kandinsky 3.0 across Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) (32 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "kandinsky_community_kand.spotlight",
          "title": "Kandinsky 3.0: CLIP Text Prompt Encoder & Token Projection",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = CLIP_Text(prompt)",
          "narration": "Encodes input text tokens into the shared CLIP text-image latent manifold. Configured on Kandinsky 3.0 (D=4096).",
          "insightCallout": "Transforms activations along CLIP TEXT inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen).",
          "contrastTag": "Kandinsky 3.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "latent-consistency/lcm-lora-sdv1-5"
    ],
    "displayName": "lcm-lora-sdv1-5",
    "extendsSubFamily": "vision.diffusion_consistency_distilled",
    "curatedSummary": "lcm-lora-sdv1-5 (latent-consistency/lcm-lora-sdv1-5) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via Few-Step Consistency & (4 architectural stages, multi-stage latent tensor pipeline; 150,326 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "latent_consistency_lcm_lora_sdv1_5_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Few-Step Consistency &",
        "tooltip": "lcm-lora-sdv1-5 (latent-consistency/lcm-lora-sdv1-5) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via Few-Step Consistency & (4 architectural stages, multi-stage latent tensor pipeline; 150,326 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "lcm-lora-sdv1-5 Live Walkthrough",
          "narration": "Traces lcm-lora-sdv1-5 across Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "latent_consistency_lcm_l.spotlight",
          "title": "lcm-lora-sdv1-5: Distilled Text Prompt & Guidance Scale Cond",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = CLIP(prompt); w_emb = Sinusoid(w_cfg)",
          "narration": "Embeds text prompt alongside target CFG guidance scale w directly inside the student network. Configured on lcm-lora-sdv1-5 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT + W inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow).",
          "contrastTag": "lcm-lora-sdv1-5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "latent-consistency/lcm-lora-sdxl"
    ],
    "displayName": "LCM-LoRA SDXL",
    "extendsSubFamily": "vision.diffusion_consistency_distilled",
    "curatedSummary": "LCM-LoRA SDXL (latent-consistency/lcm-lora-sdxl) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via Few-Step Consistency & (4 architectural stages, multi-stage latent tensor pipeline; 35,221 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "latent_consistency_lcm_lora_sdxl_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Few-Step Consistency &",
        "tooltip": "LCM-LoRA SDXL (latent-consistency/lcm-lora-sdxl) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via Few-Step Consistency & (4 architectural stages, multi-stage latent tensor pipeline; 35,221 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LCM-LoRA SDXL Live Walkthrough",
          "narration": "Traces LCM-LoRA SDXL across Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "latent_consistency_lcm_l.spotlight",
          "title": "LCM-LoRA SDXL: Distilled Text Prompt & Guidance Scale Cond",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = CLIP(prompt); w_emb = Sinusoid(w_cfg)",
          "narration": "Embeds text prompt alongside target CFG guidance scale w directly inside the student network. Configured on LCM-LoRA SDXL (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PROMPT + W inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow).",
          "contrastTag": "LCM-LoRA SDXL",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lllyasviel/ControlNet"
    ],
    "displayName": "ControlNet",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "ControlNet (lllyasviel/ControlNet) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "lllyasviel_controlnet_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent U-Net Diffusion",
        "tooltip": "ControlNet (lllyasviel/ControlNet) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ControlNet Live Walkthrough",
          "narration": "Traces ControlNet across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (6 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lllyasviel_controlnet_ar.spotlight",
          "title": "ControlNet: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on ControlNet (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "ControlNet",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lllyasviel/control_v11p_sd15_canny"
    ],
    "displayName": "ControlNet / IP-Adapter Spatial Conditioning",
    "extendsSubFamily": "vision.diffusion_spatial_control_adapters",
    "curatedSummary": "ControlNet / IP-Adapter Spatial Conditioning (lllyasviel/control_v11p_sd15_canny) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via ControlNetModel (2 layers, D=768; 33,386 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "lllyasviel_control_v11p_sd15_canny_arch",
      "hidden": 768,
      "layers": 2
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "ControlNet / IP-Adapter Spatial Conditioning (lllyasviel/control_v11p_sd15_canny) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via ControlNetModel (2 layers, D=768; 33,386 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ControlNet / IP-Adapter Spatial Conditioning Live Walkthrough",
          "narration": "Traces ControlNet / IP-Adapter Spatial Conditioning across Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) (2 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lllyasviel_control_v11p_.spotlight",
          "title": "ControlNet / IP-Adapter Spatial Conditioning: Spatial Hint Conv Embed (Canny / Depth / Pose)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_cond = ZeroConv(ConvDown_8x(HintImage))",
          "narration": "Downsamples pixel-space control signals (Canny edges, depth maps, OpenPose skeletons) into latent spatial resolution. Configured on ControlNet / IP-Adapter Spatial Conditioning (D=768).",
          "insightCallout": "Transforms activations along HINT CONV inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I).",
          "contrastTag": "ControlNet / IP-Adapter ",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lllyasviel/control_v11p_sd15_openpose"
    ],
    "displayName": "control_v11p_sd15_openpose",
    "extendsSubFamily": "vision.diffusion_spatial_control_adapters",
    "curatedSummary": "control_v11p_sd15_openpose (lllyasviel/control_v11p_sd15_openpose) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via ControlNetModel (2 layers, D=768; 30,082 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "lllyasviel_control_v11p_sd15_openpose_arch",
      "hidden": 768,
      "layers": 2
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "control_v11p_sd15_openpose (lllyasviel/control_v11p_sd15_openpose) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via ControlNetModel (2 layers, D=768; 30,082 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "control_v11p_sd15_openpose Live Walkthrough",
          "narration": "Traces control_v11p_sd15_openpose across Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) (2 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lllyasviel_control_v11p_.spotlight",
          "title": "control_v11p_sd15_openpose: Spatial Hint Conv Embed (Canny / Depth / Pose)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_cond = ZeroConv(ConvDown_8x(HintImage))",
          "narration": "Downsamples pixel-space control signals (Canny edges, depth maps, OpenPose skeletons) into latent spatial resolution. Configured on control_v11p_sd15_openpose (D=768).",
          "insightCallout": "Transforms activations along HINT CONV inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I).",
          "contrastTag": "control_v11p_sd15_openpo",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lllyasviel/ic-light"
    ],
    "displayName": "IC-Light",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "IC-Light (lllyasviel/ic-light) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "lllyasviel_ic_light_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Latent U-Net Diffusion",
        "tooltip": "IC-Light (lllyasviel/ic-light) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via Latent U-Net Diffusion (6 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "IC-Light Live Walkthrough",
          "narration": "Traces IC-Light across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (6 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lllyasviel_ic_light_arch.spotlight",
          "title": "IC-Light: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on IC-Light (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "IC-Light",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lllyasviel/sd-controlnet-canny"
    ],
    "displayName": "ControlNet Canny (SD 1.5)",
    "extendsSubFamily": "vision.diffusion_spatial_control_adapters",
    "curatedSummary": "ControlNet Canny (SD 1.5) (lllyasviel/sd-controlnet-canny) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via ControlNetModel (2 layers, D=768; 25,125 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "lllyasviel_sd_controlnet_canny_arch",
      "hidden": 768,
      "layers": 2
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "ControlNet Canny (SD 1.5) (lllyasviel/sd-controlnet-canny) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via ControlNetModel (2 layers, D=768; 25,125 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ControlNet Canny (SD 1.5) Live Walkthrough",
          "narration": "Traces ControlNet Canny (SD 1.5) across Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) (2 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lllyasviel_sd_controlnet.spotlight",
          "title": "ControlNet Canny (SD 1.5): Spatial Hint Conv Embed (Canny / Depth / Pose)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_cond = ZeroConv(ConvDown_8x(HintImage))",
          "narration": "Downsamples pixel-space control signals (Canny edges, depth maps, OpenPose skeletons) into latent spatial resolution. Configured on ControlNet Canny (SD 1.5) (D=768).",
          "insightCallout": "Transforms activations along HINT CONV inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I).",
          "contrastTag": "ControlNet Canny (SD 1.5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lodestones/Chroma"
    ],
    "displayName": "Chroma",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Chroma (lodestones/Chroma) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via ChromaPipeline (19 layers, D=4096; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "lodestones_chroma_arch",
      "hidden": 4096,
      "layers": 19,
      "heads": 24,
      "vocab": 32128,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "19 layers / 24 heads",
        "tooltip": "Chroma (lodestones/Chroma) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via ChromaPipeline (19 layers, D=4096; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Chroma Live Walkthrough",
          "narration": "Traces Chroma across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (19 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lodestones_chroma_arch.spotlight",
          "title": "Chroma: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Chroma (D=4096).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Chroma",
          "importance": 3
        }
      }
    ]
  }
])
