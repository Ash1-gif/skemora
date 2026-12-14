import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "facebook/convnext-base-224"
    ],
    "displayName": "convnext-base-224",
    "extendsSubFamily": "vision.modern_cnn",
    "curatedSummary": "convnext-base-224 (facebook/convnext-base-224) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via ConvNextForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 2,991 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_convnext_base_224_arch",
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Modern Depthwise ConvNet",
        "tooltip": "convnext-base-224 (facebook/convnext-base-224) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via ConvNextForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 2,991 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "convnext-base-224 Live Walkthrough",
          "narration": "Traces convnext-base-224 across Modern Depthwise ConvNet (ConvNeXt / InternImage) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_convnext_base_2.spotlight",
          "title": "convnext-base-224: Patchify 4x4 Conv Stem + Channels-First LayerNorm",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = LayerNorm(Conv2d_4x4_s4(I))",
          "narration": "Replaces classic 7x7 stems with non-overlapping 4x4 strided convolutions matching ViT patchification. Configured on convnext-base-224 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH STEM inside Modern Depthwise ConvNet (ConvNeXt / InternImage).",
          "contrastTag": "convnext-base-224",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/convnext-large-224"
    ],
    "displayName": "ConvNeXt Large",
    "extendsSubFamily": "vision.modern_cnn",
    "curatedSummary": "ConvNeXt Large (facebook/convnext-large-224) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via ConvNextForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 551 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "facebook_convnext_large_224_arch",
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Modern Depthwise ConvNet",
        "tooltip": "ConvNeXt Large (facebook/convnext-large-224) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via ConvNextForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 551 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ConvNeXt Large Live Walkthrough",
          "narration": "Traces ConvNeXt Large across Modern Depthwise ConvNet (ConvNeXt / InternImage) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_convnext_large_.spotlight",
          "title": "ConvNeXt Large: Patchify 4x4 Conv Stem + Channels-First LayerNorm",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = LayerNorm(Conv2d_4x4_s4(I))",
          "narration": "Replaces classic 7x7 stems with non-overlapping 4x4 strided convolutions matching ViT patchification. Configured on ConvNeXt Large (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH STEM inside Modern Depthwise ConvNet (ConvNeXt / InternImage).",
          "contrastTag": "ConvNeXt Large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/convnextv2-base-22k-224"
    ],
    "displayName": "ConvNeXt V2",
    "extendsSubFamily": "vision.modern_cnn",
    "curatedSummary": "ConvNeXt V2 (facebook/convnextv2-base-22k-224) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via ConvNextV2ForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 6,605 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_convnextv2_base_22k_224_arch",
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Modern Depthwise ConvNet",
        "tooltip": "ConvNeXt V2 (facebook/convnextv2-base-22k-224) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via ConvNextV2ForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 6,605 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ConvNeXt V2 Live Walkthrough",
          "narration": "Traces ConvNeXt V2 across Modern Depthwise ConvNet (ConvNeXt / InternImage) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_convnextv2_base.spotlight",
          "title": "ConvNeXt V2: Patchify 4x4 Conv Stem + Channels-First LayerNorm",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = LayerNorm(Conv2d_4x4_s4(I))",
          "narration": "Replaces classic 7x7 stems with non-overlapping 4x4 strided convolutions matching ViT patchification. Configured on ConvNeXt V2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH STEM inside Modern Depthwise ConvNet (ConvNeXt / InternImage).",
          "contrastTag": "ConvNeXt V2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/cotracker3"
    ],
    "displayName": "CoTracker3",
    "extendsSubFamily": "vision.optical_flow_tracking",
    "curatedSummary": "CoTracker3 (facebook/cotracker3) implements 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) via 4D All-Pairs Correlation + (4 architectural stages, multi-stage latent tensor pipeline; 37,540 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_cotracker3_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "4D All-Pairs Correlation +",
        "tooltip": "CoTracker3 (facebook/cotracker3) implements 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) via 4D All-Pairs Correlation + (4 architectural stages, multi-stage latent tensor pipeline; 37,540 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CoTracker3 Live Walkthrough",
          "narration": "Traces CoTracker3 across 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_cotracker3_arch.spotlight",
          "title": "CoTracker3: Shared Siamese Feature Encoder (Frame t & t+1)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1, F_2 = SharedResNet_8x(I_t, I_{t+1})",
          "narration": "Encodes adjacent video frames into dense 1/8-scale feature maps for dense visual correspondence. Configured on CoTracker3 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SIAMESE FNET inside 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR).",
          "contrastTag": "CoTracker3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/deit-base-distilled-patch16-224"
    ],
    "displayName": "DeiT Base",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "DeiT Base (facebook/deit-base-distilled-patch16-224) implements Isotropic Patch Vision Transformer (ViT) via DeiTForImageClassificationWithTeacher (12 layers, D=768; 3,980 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_deit_base_distilled_patch16_224_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "resolution": "224x224"
    }
  },
  {
    "repoIds": [
      "facebook/detr-resnet-101"
    ],
    "displayName": "detr-resnet-101",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "detr-resnet-101 (facebook/detr-resnet-101) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via DetrForObjectDetection (6 layers, D=256; 11,742 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_detr_resnet_101_arch",
      "hidden": 256,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048,
      "contextLength": 1024
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 8 heads",
        "tooltip": "detr-resnet-101 (facebook/detr-resnet-101) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via DetrForObjectDetection (6 layers, D=256; 11,742 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "detr-resnet-101 Live Walkthrough",
          "narration": "Traces detr-resnet-101 across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (6 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_detr_resnet_101.spotlight",
          "title": "detr-resnet-101: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on detr-resnet-101 (D=256).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "detr-resnet-101",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/detr-resnet-50"
    ],
    "displayName": "DETR ResNet-50",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "DETR ResNet-50 (facebook/detr-resnet-50) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via DetrForObjectDetection (6 layers, D=256; 177,580 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_detr_resnet_50_arch",
      "hidden": 256,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048,
      "contextLength": 1024
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 8 heads",
        "tooltip": "DETR ResNet-50 (facebook/detr-resnet-50) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via DetrForObjectDetection (6 layers, D=256; 177,580 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DETR ResNet-50 Live Walkthrough",
          "narration": "Traces DETR ResNet-50 across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (6 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_detr_resnet_50_.spotlight",
          "title": "DETR ResNet-50: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on DETR ResNet-50 (D=256).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "DETR ResNet-50",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/dino-vitb16"
    ],
    "displayName": "dino-vitb16",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "dino-vitb16 (facebook/dino-vitb16) implements Isotropic Patch Vision Transformer (ViT) via ViTModel (12 layers, D=768; 666,403 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_dino_vitb16_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "resolution": "224x224"
    }
  },
  {
    "repoIds": [
      "facebook/dino-vits16"
    ],
    "displayName": "DINO ViT-S/16",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "DINO ViT-S/16 (facebook/dino-vits16) implements Isotropic Patch Vision Transformer (ViT) via ViTModel (12 layers, D=384; 37,727 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_dino_vits16_arch",
      "hidden": 384,
      "layers": 12,
      "heads": 6,
      "intermediate": 1536,
      "resolution": "224x224"
    }
  },
  {
    "repoIds": [
      "facebook/dinov2-base"
    ],
    "displayName": "DINOv2 Base",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "DINOv2 Base (facebook/dinov2-base) implements Isotropic Patch Vision Transformer (ViT) via Dinov2Model (12 layers, D=768; 4,693,650 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "facebook_dinov2_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "resolution": "518x518"
    }
  },
  {
    "repoIds": [
      "facebook/dinov2-giant"
    ],
    "displayName": "DINOv2 Giant",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "DINOv2 Giant (facebook/dinov2-giant) implements Isotropic Patch Vision Transformer (ViT) via Dinov2Model (40 layers, D=1536; 270,243 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_dinov2_giant_arch",
      "hidden": 1536,
      "layers": 40,
      "heads": 24,
      "resolution": "518x518"
    }
  },
  {
    "repoIds": [
      "facebook/dinov2-large"
    ],
    "displayName": "DINOv2 Large",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "DINOv2 Large (facebook/dinov2-large) implements Isotropic Patch Vision Transformer (ViT) via Dinov2Model (24 layers, D=1024; 669,935 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_dinov2_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "resolution": "518x518"
    }
  },
  {
    "repoIds": [
      "facebook/dinov2-small"
    ],
    "displayName": "dinov2-small",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "dinov2-small (facebook/dinov2-small) implements Isotropic Patch Vision Transformer (ViT) via Dinov2Model (12 layers, D=384; 2,295,650 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "facebook_dinov2_small_arch",
      "hidden": 384,
      "layers": 12,
      "heads": 6,
      "resolution": "518x518"
    }
  },
  {
    "repoIds": [
      "facebook/dinov3-vitb16-pretrain-lvd1689m"
    ],
    "displayName": "dinov3-vitb16-pretrain-lvd1689m",
    "extendsSubFamily": "vision.masked_image_reconstruction",
    "curatedSummary": "dinov3-vitb16-pretrain-lvd1689m (facebook/dinov3-vitb16-pretrain-lvd1689m) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via DINOv3ViTModel (4 architectural stages, multi-stage latent tensor pipeline; 330,645 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_dinov3_vitb16_pretrain_lvd1689m_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Masked Image Modeling",
        "tooltip": "dinov3-vitb16-pretrain-lvd1689m (facebook/dinov3-vitb16-pretrain-lvd1689m) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via DINOv3ViTModel (4 architectural stages, multi-stage latent tensor pipeline; 330,645 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "dinov3-vitb16-pretrain-lvd1689m Live Walkthrough",
          "narration": "Traces dinov3-vitb16-pretrain-lvd1689m across Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_dinov3_vitb16_p.spotlight",
          "title": "dinov3-vitb16-pretrain-lvd1689m: Patchify + Random High-Ratio Masking (75%)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_vis = KeepUnmasked(PatchEmbed(I) + Pos, keep=25%)",
          "narration": "Drops 75% of image patches completely so only visible 25% enter the heavy ViT encoder. Configured on dinov3-vitb16-pretrain-lvd1689m (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MASK 75% inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3).",
          "contrastTag": "dinov3-vitb16-pretrain-l",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/dinov3-vith16plus-pretrain-lvd1689m"
    ],
    "displayName": "DINOv3 ViT-H/16+",
    "extendsSubFamily": "vision.masked_image_reconstruction",
    "curatedSummary": "DINOv3 ViT-H/16+ (facebook/dinov3-vith16plus-pretrain-lvd1689m) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via DINOv3ViTModel (4 architectural stages, multi-stage latent tensor pipeline; 52,165 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_dinov3_vith16plus_pretrain_lvd1689m_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Masked Image Modeling",
        "tooltip": "DINOv3 ViT-H/16+ (facebook/dinov3-vith16plus-pretrain-lvd1689m) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via DINOv3ViTModel (4 architectural stages, multi-stage latent tensor pipeline; 52,165 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DINOv3 ViT-H/16+ Live Walkthrough",
          "narration": "Traces DINOv3 ViT-H/16+ across Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_dinov3_vith16pl.spotlight",
          "title": "DINOv3 ViT-H/16+: Patchify + Random High-Ratio Masking (75%)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_vis = KeepUnmasked(PatchEmbed(I) + Pos, keep=25%)",
          "narration": "Drops 75% of image patches completely so only visible 25% enter the heavy ViT encoder. Configured on DINOv3 ViT-H/16+ (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MASK 75% inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3).",
          "contrastTag": "DINOv3 ViT-H/16+",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/dinov3-vitl16-pretrain-lvd1689m"
    ],
    "displayName": "DINOv3 ViT-L/16",
    "extendsSubFamily": "vision.masked_image_reconstruction",
    "curatedSummary": "DINOv3 ViT-L/16 (facebook/dinov3-vitl16-pretrain-lvd1689m) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via DINOv3ViTModel (4 architectural stages, multi-stage latent tensor pipeline; 622,325 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_dinov3_vitl16_pretrain_lvd1689m_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Masked Image Modeling",
        "tooltip": "DINOv3 ViT-L/16 (facebook/dinov3-vitl16-pretrain-lvd1689m) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via DINOv3ViTModel (4 architectural stages, multi-stage latent tensor pipeline; 622,325 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DINOv3 ViT-L/16 Live Walkthrough",
          "narration": "Traces DINOv3 ViT-L/16 across Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_dinov3_vitl16_p.spotlight",
          "title": "DINOv3 ViT-L/16: Patchify + Random High-Ratio Masking (75%)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_vis = KeepUnmasked(PatchEmbed(I) + Pos, keep=25%)",
          "narration": "Drops 75% of image patches completely so only visible 25% enter the heavy ViT encoder. Configured on DINOv3 ViT-L/16 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MASK 75% inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3).",
          "contrastTag": "DINOv3 ViT-L/16",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/mask2former-swin-large-ade-semantic"
    ],
    "displayName": "Mask2Former / OneFormer",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "Mask2Former / OneFormer (facebook/mask2former-swin-large-ade-semantic) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via Mask2FormerForUniversalSegmentation (10 layers, D=256; 356,301 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_mask2former_swin_large_ade_semantic_arch",
      "hidden": 256,
      "layers": 10,
      "heads": 8
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "10 layers / 8 heads",
        "tooltip": "Mask2Former / OneFormer (facebook/mask2former-swin-large-ade-semantic) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via Mask2FormerForUniversalSegmentation (10 layers, D=256; 356,301 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Mask2Former / OneFormer Live Walkthrough",
          "narration": "Traces Mask2Former / OneFormer across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (10 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_mask2former_swi.spotlight",
          "title": "Mask2Former / OneFormer: Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on Mask2Former / OneFormer (D=256).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "Mask2Former / OneFormer",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/mask2former-swin-large-coco-instance"
    ],
    "displayName": "mask2former-swin-large-coco-instance",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "mask2former-swin-large-coco-instance (facebook/mask2former-swin-large-coco-instance) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via Mask2FormerForUniversalSegmentation (10 layers, D=256; 17,575 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_mask2former_swin_large_coco_instance_arch",
      "hidden": 256,
      "layers": 10,
      "heads": 8
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "10 layers / 8 heads",
        "tooltip": "mask2former-swin-large-coco-instance (facebook/mask2former-swin-large-coco-instance) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via Mask2FormerForUniversalSegmentation (10 layers, D=256; 17,575 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "mask2former-swin-large-coco-instance Live Walkthrough",
          "narration": "Traces mask2former-swin-large-coco-instance across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (10 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_mask2former_swi.spotlight",
          "title": "mask2former-swin-large-coco-instance: Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on mask2former-swin-large-coco-instance (D=256).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "mask2former-swin-large-c",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/mask2former-swin-large-coco-panoptic"
    ],
    "displayName": "Mask2Former",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "Mask2Former (facebook/mask2former-swin-large-coco-panoptic) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via Mask2FormerForUniversalSegmentation (10 layers, D=256; 18,747 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_mask2former_swin_large_coco_panoptic_arch",
      "hidden": 256,
      "layers": 10,
      "heads": 8
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "10 layers / 8 heads",
        "tooltip": "Mask2Former (facebook/mask2former-swin-large-coco-panoptic) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via Mask2FormerForUniversalSegmentation (10 layers, D=256; 18,747 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Mask2Former Live Walkthrough",
          "narration": "Traces Mask2Former across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (10 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_mask2former_swi.spotlight",
          "title": "Mask2Former: Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on Mask2Former (D=256).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "Mask2Former",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/regnet-y-040"
    ],
    "displayName": "RegNet",
    "extendsSubFamily": "vision.residual_cnn",
    "curatedSummary": "RegNet (facebook/regnet-y-040) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via RegNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 2,062 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_regnet_y_040_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Multi-Stage Residual ConvNet",
        "tooltip": "RegNet (facebook/regnet-y-040) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via RegNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 2,062 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "RegNet Live Walkthrough",
          "narration": "Traces RegNet across Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_regnet_y_040_ar.spotlight",
          "title": "RegNet: 7x7 Strided Conv1 + BatchNorm + MaxPool Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = MaxPool_3x3(ReLU(BN(Conv7x7_s2(I))))",
          "narration": "Compresses raw RGB pixels 4x cleanly using initial 7x7 convolution and spatial pooling. Configured on RegNet (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CONV1 STEM inside Multi-Stage Residual ConvNet (ResNet / RegNet / BiT).",
          "contrastTag": "RegNet",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/sam-vit-base"
    ],
    "displayName": "sam-vit-base",
    "extendsSubFamily": "vision.promptable_segmentation",
    "curatedSummary": "sam-vit-base (facebook/sam-vit-base) implements Promptable Two-Way Mask Transformer (SAM 1-3) via SamModel (12 layers, D=768; 564,310 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_sam_vit_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 6144,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "sam-vit-base (facebook/sam-vit-base) implements Promptable Two-Way Mask Transformer (SAM 1-3) via SamModel (12 layers, D=768; 564,310 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "sam-vit-base Live Walkthrough",
          "narration": "Traces sam-vit-base across Promptable Two-Way Mask Transformer (SAM 1-3) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_sam_vit_base_ar.spotlight",
          "title": "sam-vit-base: High-Res ViT / Hiera Image Encoder (Window+Global)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = NeckConv(WindowGlobalViT(PatchEmbed(I_1024)))",
          "narration": "Encodes high-resolution 1024px frames using windowed local self-attention with periodic global cross-patch blocks into [64, 64] spatial neck embeddings. Configured on sam-vit-base (D=768).",
          "insightCallout": "Transforms activations along IMAGE ENC inside Promptable Two-Way Mask Transformer (SAM 1-3).",
          "contrastTag": "sam-vit-base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/sam-vit-huge"
    ],
    "displayName": "SAM (Segment Anything)",
    "extendsSubFamily": "vision.promptable_segmentation",
    "curatedSummary": "SAM (Segment Anything) (facebook/sam-vit-huge) implements Promptable Two-Way Mask Transformer (SAM 1-3) via SamModel (32 layers, D=1280; 218,339 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_sam_vit_huge_arch",
      "hidden": 1280,
      "layers": 32,
      "heads": 16,
      "intermediate": 6144,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 16 heads",
        "tooltip": "SAM (Segment Anything) (facebook/sam-vit-huge) implements Promptable Two-Way Mask Transformer (SAM 1-3) via SamModel (32 layers, D=1280; 218,339 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SAM (Segment Anything) Live Walkthrough",
          "narration": "Traces SAM (Segment Anything) across Promptable Two-Way Mask Transformer (SAM 1-3) (32 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_sam_vit_huge_ar.spotlight",
          "title": "SAM (Segment Anything): High-Res ViT / Hiera Image Encoder (Window+Global)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = NeckConv(WindowGlobalViT(PatchEmbed(I_1024)))",
          "narration": "Encodes high-resolution 1024px frames using windowed local self-attention with periodic global cross-patch blocks into [64, 64] spatial neck embeddings. Configured on SAM (Segment Anything) (D=1280).",
          "insightCallout": "Transforms activations along IMAGE ENC inside Promptable Two-Way Mask Transformer (SAM 1-3).",
          "contrastTag": "SAM (Segment Anything)",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/vit-mae-base"
    ],
    "displayName": "ViT-MAE",
    "extendsSubFamily": "vision.masked_image_reconstruction",
    "curatedSummary": "ViT-MAE (facebook/vit-mae-base) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via ViTMAEForPreTraining (12 layers, D=768; 37,976 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_vit_mae_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "ViT-MAE (facebook/vit-mae-base) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via ViTMAEForPreTraining (12 layers, D=768; 37,976 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ViT-MAE Live Walkthrough",
          "narration": "Traces ViT-MAE across Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_vit_mae_base_ar.spotlight",
          "title": "ViT-MAE: Patchify + Random High-Ratio Masking (75%)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_vis = KeepUnmasked(PatchEmbed(I) + Pos, keep=25%)",
          "narration": "Drops 75% of image patches completely so only visible 25% enter the heavy ViT encoder. Configured on ViT-MAE (D=768).",
          "insightCallout": "Transforms activations along MASK 75% inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3).",
          "contrastTag": "ViT-MAE",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "fal/AuraFlow-v0.3"
    ],
    "displayName": "AuraFlow-v0.3",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "AuraFlow-v0.3 (fal/AuraFlow-v0.3) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via AuraFlowPipeline (24 layers, D=2048; 1,749 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "fal_auraflow_v0_3_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 12,
      "vocab": 32128,
      "resolution": "64x64"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 12 heads",
        "tooltip": "AuraFlow-v0.3 (fal/AuraFlow-v0.3) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via AuraFlowPipeline (24 layers, D=2048; 1,749 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "AuraFlow-v0.3 Live Walkthrough",
          "narration": "Traces AuraFlow-v0.3 across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (24 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "fal_auraflow_v0_3_arch.spotlight",
          "title": "AuraFlow-v0.3: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on AuraFlow-v0.3 (D=2048).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "AuraFlow-v0.3",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "fal/AuraFlow"
    ],
    "displayName": "AuraFlow",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "AuraFlow (fal/AuraFlow) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via AuraFlowPipeline (24 layers, D=2048; 1,006 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "fal_auraflow_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 12,
      "vocab": 32128,
      "resolution": "64x64"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 12 heads",
        "tooltip": "AuraFlow (fal/AuraFlow) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via AuraFlowPipeline (24 layers, D=2048; 1,006 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "AuraFlow Live Walkthrough",
          "narration": "Traces AuraFlow across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (24 layers, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "fal_auraflow_arch.spotlight",
          "title": "AuraFlow: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on AuraFlow (D=2048).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "AuraFlow",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "flaviagiammarino/medsam-vit-base"
    ],
    "displayName": "MedSAM",
    "extendsSubFamily": "vision.promptable_segmentation",
    "curatedSummary": "MedSAM (flaviagiammarino/medsam-vit-base) implements Promptable Two-Way Mask Transformer (SAM 1-3) via SamModel (12 layers, D=768; 1,327 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "flaviagiammarino_medsam_vit_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 6144,
      "resolution": "1024x1024"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "MedSAM (flaviagiammarino/medsam-vit-base) implements Promptable Two-Way Mask Transformer (SAM 1-3) via SamModel (12 layers, D=768; 1,327 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MedSAM Live Walkthrough",
          "narration": "Traces MedSAM across Promptable Two-Way Mask Transformer (SAM 1-3) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "flaviagiammarino_medsam_.spotlight",
          "title": "MedSAM: High-Res ViT / Hiera Image Encoder (Window+Global)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = NeckConv(WindowGlobalViT(PatchEmbed(I_1024)))",
          "narration": "Encodes high-resolution 1024px frames using windowed local self-attention with periodic global cross-patch blocks into [64, 64] spatial neck embeddings. Configured on MedSAM (D=768).",
          "insightCallout": "Transforms activations along IMAGE ENC inside Promptable Two-Way Mask Transformer (SAM 1-3).",
          "contrastTag": "MedSAM",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/ddpm-celebahq-256"
    ],
    "displayName": "DDPM",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "DDPM (google/ddpm-celebahq-256) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via DDPMPipeline (2 layers, D=512; 3,688 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_ddpm_celebahq_256_arch",
      "hidden": 512,
      "layers": 2,
      "resolution": "256x256"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "DDPM (google/ddpm-celebahq-256) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via DDPMPipeline (2 layers, D=512; 3,688 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DDPM Live Walkthrough",
          "narration": "Traces DDPM across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (2 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_ddpm_celebahq_256.spotlight",
          "title": "DDPM: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on DDPM (D=512).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "DDPM",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/efficientnet-b0"
    ],
    "displayName": "EfficientNet-B0",
    "extendsSubFamily": "vision.mobile_inverted_cnn",
    "curatedSummary": "EfficientNet-B0 (google/efficientnet-b0) implements Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) via EfficientNetForImageClassification (4 architectural stages, D=1280; 4,149 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_efficientnet_b0_arch",
      "hidden": 1280,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Depthwise Separable",
        "tooltip": "EfficientNet-B0 (google/efficientnet-b0) implements Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) via EfficientNetForImageClassification (4 architectural stages, D=1280; 4,149 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "EfficientNet-B0 Live Walkthrough",
          "narration": "Traces EfficientNet-B0 across Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) (4 architectural stages, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_efficientnet_b0_a.spotlight",
          "title": "EfficientNet-B0: Edge 3x3 Depthwise Stem & Channel Expand",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = Hardswish(BN(Conv3x3_s2(I)))",
          "narration": "Lightweight initial convolution designed for mobile & microcontroller power budgets. Configured on EfficientNet-B0 (D=1280).",
          "insightCallout": "Transforms activations along MOBILE STEM inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet).",
          "contrastTag": "EfficientNet-B0",
          "importance": 3
        }
      }
    ]
  }
])
