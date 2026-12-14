import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "lpiccinelli/unidepth-v2-vitl14"
    ],
    "displayName": "UniDepth",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "UniDepth (lpiccinelli/unidepth-v2-vitl14) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 425,447 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "lpiccinelli_unidepth_v2_vitl14_arch",
      "heads": 8
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Dense Prediction / 8 heads",
        "tooltip": "UniDepth (lpiccinelli/unidepth-v2-vitl14) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 425,447 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "UniDepth Live Walkthrough",
          "narration": "Traces UniDepth across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lpiccinelli_unidepth_v2_.spotlight",
          "title": "UniDepth: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on UniDepth (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "UniDepth",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "madebyollin/sdxl-vae-fp16-fix"
    ],
    "displayName": "sdxl-vae-fp16-fix",
    "extendsSubFamily": "vision.diffusion_vae_tokenizer",
    "curatedSummary": "sdxl-vae-fp16-fix (madebyollin/sdxl-vae-fp16-fix) implements Continuous KL-VAE / Tiny-VAE Spatial Autoencoder via AutoencoderKL (2 layers, D=512; 438,073 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "madebyollin_sdxl_vae_fp16_fix_arch",
      "hidden": 512,
      "layers": 2,
      "resolution": "512x512"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "sdxl-vae-fp16-fix (madebyollin/sdxl-vae-fp16-fix) implements Continuous KL-VAE / Tiny-VAE Spatial Autoencoder via AutoencoderKL (2 layers, D=512; 438,073 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "sdxl-vae-fp16-fix Live Walkthrough",
          "narration": "Traces sdxl-vae-fp16-fix across Continuous KL-VAE / Tiny-VAE Spatial Autoencoder (2 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "madebyollin_sdxl_vae_fp1.spotlight",
          "title": "sdxl-vae-fp16-fix: Image Spatial Input & ConvIn Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = Conv2d_3x3(I_rgb)",
          "narration": "Maps normalized 3-channel RGB pixels ([-1, 1]) into initial 128-channel spatial features via 3x3 convolutions. Configured on sdxl-vae-fp16-fix (D=512).",
          "insightCallout": "Transforms activations along CONV IN inside Continuous KL-VAE / Tiny-VAE Spatial Autoencoder.",
          "contrastTag": "sdxl-vae-fp16-fix",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/beit-base-patch16-224-pt22k-ft22k"
    ],
    "displayName": "BEiT",
    "extendsSubFamily": "vision.masked_image_reconstruction",
    "curatedSummary": "BEiT (microsoft/beit-base-patch16-224-pt22k-ft22k) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via BeitForImageClassification (12 layers, D=768; 12,010 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_beit_base_patch16_224_pt22k_ft22k_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 8192,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "BEiT (microsoft/beit-base-patch16-224-pt22k-ft22k) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via BeitForImageClassification (12 layers, D=768; 12,010 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BEiT Live Walkthrough",
          "narration": "Traces BEiT across Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_beit_base_patc.spotlight",
          "title": "BEiT: Patchify + Random High-Ratio Masking (75%)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_vis = KeepUnmasked(PatchEmbed(I) + Pos, keep=25%)",
          "narration": "Drops 75% of image patches completely so only visible 25% enter the heavy ViT encoder. Configured on BEiT (D=768).",
          "insightCallout": "Transforms activations along MASK 75% inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3).",
          "contrastTag": "BEiT",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/beit-base-patch16-224"
    ],
    "displayName": "beit-base-patch16-224",
    "extendsSubFamily": "vision.masked_image_reconstruction",
    "curatedSummary": "beit-base-patch16-224 (microsoft/beit-base-patch16-224) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via BeitForImageClassification (12 layers, D=768; 8,513 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_beit_base_patch16_224_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 8192,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "beit-base-patch16-224 (microsoft/beit-base-patch16-224) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via BeitForImageClassification (12 layers, D=768; 8,513 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "beit-base-patch16-224 Live Walkthrough",
          "narration": "Traces beit-base-patch16-224 across Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_beit_base_patc.spotlight",
          "title": "beit-base-patch16-224: Patchify + Random High-Ratio Masking (75%)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_vis = KeepUnmasked(PatchEmbed(I) + Pos, keep=25%)",
          "narration": "Drops 75% of image patches completely so only visible 25% enter the heavy ViT encoder. Configured on beit-base-patch16-224 (D=768).",
          "insightCallout": "Transforms activations along MASK 75% inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3).",
          "contrastTag": "beit-base-patch16-224",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/rad-dino"
    ],
    "displayName": "rad-dino",
    "extendsSubFamily": "vision.isotropic_vit",
    "curatedSummary": "rad-dino (microsoft/rad-dino) implements Isotropic Patch Vision Transformer (ViT) via Dinov2Model (12 layers, D=768; 67,975 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_rad_dino_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "resolution": "518x518"
    }
  },
  {
    "repoIds": [
      "microsoft/resnet-101"
    ],
    "displayName": "ResNet-101",
    "extendsSubFamily": "vision.residual_cnn",
    "curatedSummary": "ResNet-101 (microsoft/resnet-101) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 916 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "microsoft_resnet_101_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Multi-Stage Residual ConvNet",
        "tooltip": "ResNet-101 (microsoft/resnet-101) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 916 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ResNet-101 Live Walkthrough",
          "narration": "Traces ResNet-101 across Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_resnet_101_arc.spotlight",
          "title": "ResNet-101: 7x7 Strided Conv1 + BatchNorm + MaxPool Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = MaxPool_3x3(ReLU(BN(Conv7x7_s2(I))))",
          "narration": "Compresses raw RGB pixels 4x cleanly using initial 7x7 convolution and spatial pooling. Configured on ResNet-101 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CONV1 STEM inside Multi-Stage Residual ConvNet (ResNet / RegNet / BiT).",
          "contrastTag": "ResNet-101",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/resnet-152"
    ],
    "displayName": "ResNet-152",
    "extendsSubFamily": "vision.residual_cnn",
    "curatedSummary": "ResNet-152 (microsoft/resnet-152) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 1,689 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "microsoft_resnet_152_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Multi-Stage Residual ConvNet",
        "tooltip": "ResNet-152 (microsoft/resnet-152) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 1,689 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ResNet-152 Live Walkthrough",
          "narration": "Traces ResNet-152 across Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_resnet_152_arc.spotlight",
          "title": "ResNet-152: 7x7 Strided Conv1 + BatchNorm + MaxPool Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = MaxPool_3x3(ReLU(BN(Conv7x7_s2(I))))",
          "narration": "Compresses raw RGB pixels 4x cleanly using initial 7x7 convolution and spatial pooling. Configured on ResNet-152 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CONV1 STEM inside Multi-Stage Residual ConvNet (ResNet / RegNet / BiT).",
          "contrastTag": "ResNet-152",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/resnet-18"
    ],
    "displayName": "ResNet-18",
    "extendsSubFamily": "vision.residual_cnn",
    "curatedSummary": "ResNet-18 (microsoft/resnet-18) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 57,733 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_resnet_18_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Multi-Stage Residual ConvNet",
        "tooltip": "ResNet-18 (microsoft/resnet-18) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 57,733 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ResNet-18 Live Walkthrough",
          "narration": "Traces ResNet-18 across Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_resnet_18_arch.spotlight",
          "title": "ResNet-18: 7x7 Strided Conv1 + BatchNorm + MaxPool Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = MaxPool_3x3(ReLU(BN(Conv7x7_s2(I))))",
          "narration": "Compresses raw RGB pixels 4x cleanly using initial 7x7 convolution and spatial pooling. Configured on ResNet-18 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CONV1 STEM inside Multi-Stage Residual ConvNet (ResNet / RegNet / BiT).",
          "contrastTag": "ResNet-18",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/resnet-34"
    ],
    "displayName": "ResNet-34",
    "extendsSubFamily": "vision.residual_cnn",
    "curatedSummary": "ResNet-34 (microsoft/resnet-34) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 967 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "microsoft_resnet_34_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Multi-Stage Residual ConvNet",
        "tooltip": "ResNet-34 (microsoft/resnet-34) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 967 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ResNet-34 Live Walkthrough",
          "narration": "Traces ResNet-34 across Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_resnet_34_arch.spotlight",
          "title": "ResNet-34: 7x7 Strided Conv1 + BatchNorm + MaxPool Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = MaxPool_3x3(ReLU(BN(Conv7x7_s2(I))))",
          "narration": "Compresses raw RGB pixels 4x cleanly using initial 7x7 convolution and spatial pooling. Configured on ResNet-34 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CONV1 STEM inside Multi-Stage Residual ConvNet (ResNet / RegNet / BiT).",
          "contrastTag": "ResNet-34",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/resnet-50"
    ],
    "displayName": "ResNet-50",
    "extendsSubFamily": "vision.residual_cnn",
    "curatedSummary": "ResNet-50 (microsoft/resnet-50) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 91,209 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_resnet_50_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Multi-Stage Residual ConvNet",
        "tooltip": "ResNet-50 (microsoft/resnet-50) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 91,209 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ResNet-50 Live Walkthrough",
          "narration": "Traces ResNet-50 across Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_resnet_50_arch.spotlight",
          "title": "ResNet-50: 7x7 Strided Conv1 + BatchNorm + MaxPool Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "h_0 = MaxPool_3x3(ReLU(BN(Conv7x7_s2(I))))",
          "narration": "Compresses raw RGB pixels 4x cleanly using initial 7x7 convolution and spatial pooling. Configured on ResNet-50 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CONV1 STEM inside Multi-Stage Residual ConvNet (ResNet / RegNet / BiT).",
          "contrastTag": "ResNet-50",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/swin-base-patch4-window7-224"
    ],
    "displayName": "Swin Transformer Base",
    "extendsSubFamily": "vision.hierarchical_transformer",
    "curatedSummary": "Swin Transformer Base (microsoft/swin-base-patch4-window7-224) implements Hierarchical Spatial Pyramid Vision Transformer via SwinForImageClassification (3 architectural stages, multi-stage latent tensor pipeline; 38,982 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_swin_base_patch4_window7_224_arch",
      "heads": 4,
      "resolution": "224x224"
    }
  },
  {
    "repoIds": [
      "microsoft/swin-large-patch4-window12-384"
    ],
    "displayName": "Swin Transformer Large",
    "extendsSubFamily": "vision.hierarchical_transformer",
    "curatedSummary": "Swin Transformer Large (microsoft/swin-large-patch4-window12-384) implements Hierarchical Spatial Pyramid Vision Transformer via SwinForImageClassification (3 architectural stages, multi-stage latent tensor pipeline; 615 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "microsoft_swin_large_patch4_window12_384_arch",
      "heads": 6,
      "resolution": "384x384"
    }
  },
  {
    "repoIds": [
      "microsoft/swin-large-patch4-window7-224"
    ],
    "displayName": "Swin Transformer / ConvNeXt / ResNet / EfficientNetV2",
    "extendsSubFamily": "vision.hierarchical_transformer",
    "curatedSummary": "Swin Transformer / ConvNeXt / ResNet / EfficientNetV2 (microsoft/swin-large-patch4-window7-224) implements Hierarchical Spatial Pyramid Vision Transformer via SwinForImageClassification (3 architectural stages, multi-stage latent tensor pipeline; 1,747 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "microsoft_swin_large_patch4_window7_224_arch",
      "heads": 6,
      "resolution": "224x224"
    }
  },
  {
    "repoIds": [
      "microsoft/swinv2-base-patch4-window12-192-22k"
    ],
    "displayName": "Swin Transformer V2",
    "extendsSubFamily": "vision.hierarchical_transformer",
    "curatedSummary": "Swin Transformer V2 (microsoft/swinv2-base-patch4-window12-192-22k) implements Hierarchical Spatial Pyramid Vision Transformer via Swinv2ForImageClassification (4 layers, D=768; 7,687 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_swinv2_base_patch4_window12_192_22k_arch",
      "hidden": 768,
      "layers": 4,
      "heads": 4,
      "resolution": "192x192"
    }
  },
  {
    "repoIds": [
      "microsoft/table-transformer-detection"
    ],
    "displayName": "Table Transformer Detection",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "Table Transformer Detection (microsoft/table-transformer-detection) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via TableTransformerForObjectDetection (6 layers, D=256; 500,205 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_table_transformer_detection_arch",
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
        "tooltip": "Table Transformer Detection (microsoft/table-transformer-detection) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via TableTransformerForObjectDetection (6 layers, D=256; 500,205 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Table Transformer Detection Live Walkthrough",
          "narration": "Traces Table Transformer Detection across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (6 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_table_transfor.spotlight",
          "title": "Table Transformer Detection: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on Table Transformer Detection (D=256).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "Table Transformer Detect",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/table-transformer-structure-recognition"
    ],
    "displayName": "Table Transformer Structure Recognition",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "Table Transformer Structure Recognition (microsoft/table-transformer-structure-recognition) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via TableTransformerForObjectDetection (6 layers, D=256; 1,135,513 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "microsoft_table_transformer_structure_recognition_arch",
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
        "tooltip": "Table Transformer Structure Recognition (microsoft/table-transformer-structure-recognition) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via TableTransformerForObjectDetection (6 layers, D=256; 1,135,513 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Table Transformer Structure Recognition Live Walkthrough",
          "narration": "Traces Table Transformer Structure Recognition across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (6 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_table_transfor.spotlight",
          "title": "Table Transformer Structure Recognition: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on Table Transformer Structure Recognition (D=256).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "Table Transformer Struct",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/segformer-b0-finetuned-ade-512-512"
    ],
    "displayName": "SegFormer B0",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "SegFormer B0 (nvidia/segformer-b0-finetuned-ade-512-512) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via SegformerForSemanticSegmentation (4 architectural stages, multi-stage latent tensor pipeline; 254,735 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_segformer_b0_finetuned_ade_512_512_arch",
      "heads": 1,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Universal / 1 heads",
        "tooltip": "SegFormer B0 (nvidia/segformer-b0-finetuned-ade-512-512) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via SegformerForSemanticSegmentation (4 architectural stages, multi-stage latent tensor pipeline; 254,735 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SegFormer B0 Live Walkthrough",
          "narration": "Traces SegFormer B0 across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_segformer_b0_fine.spotlight",
          "title": "SegFormer B0: Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on SegFormer B0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "SegFormer B0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/segformer-b2-finetuned-ade-512-512"
    ],
    "displayName": "SegFormer",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "SegFormer (nvidia/segformer-b2-finetuned-ade-512-512) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via SegformerForSemanticSegmentation (4 architectural stages, multi-stage latent tensor pipeline; 379,610 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "nvidia_segformer_b2_finetuned_ade_512_512_arch",
      "heads": 1,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Universal / 1 heads",
        "tooltip": "SegFormer (nvidia/segformer-b2-finetuned-ade-512-512) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via SegformerForSemanticSegmentation (4 architectural stages, multi-stage latent tensor pipeline; 379,610 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SegFormer Live Walkthrough",
          "narration": "Traces SegFormer across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_segformer_b2_fine.spotlight",
          "title": "SegFormer: Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on SegFormer (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "SegFormer",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/segformer-b5-finetuned-ade-640-640"
    ],
    "displayName": "segformer-b5-finetuned-ade-640-640",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "segformer-b5-finetuned-ade-640-640 (nvidia/segformer-b5-finetuned-ade-640-640) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via SegformerForSemanticSegmentation (4 architectural stages, multi-stage latent tensor pipeline; 63,208 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "nvidia_segformer_b5_finetuned_ade_640_640_arch",
      "heads": 1,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Universal / 1 heads",
        "tooltip": "segformer-b5-finetuned-ade-640-640 (nvidia/segformer-b5-finetuned-ade-640-640) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via SegformerForSemanticSegmentation (4 architectural stages, multi-stage latent tensor pipeline; 63,208 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "segformer-b5-finetuned-ade-640-640 Live Walkthrough",
          "narration": "Traces segformer-b5-finetuned-ade-640-640 across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_segformer_b5_fine.spotlight",
          "title": "segformer-b5-finetuned-ade-640-640: Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on segformer-b5-finetuned-ade-640-640 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "segformer-b5-finetuned-a",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openai/diffusers-ct_imagenet64"
    ],
    "displayName": "Consistency Models",
    "extendsSubFamily": "vision.diffusion_consistency_distilled",
    "curatedSummary": "Consistency Models (openai/diffusers-ct_imagenet64) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via ConsistencyModelPipeline (3 layers, D=768; 54 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "openai_diffusers_ct_imagenet64_arch",
      "hidden": 768,
      "layers": 3,
      "resolution": "64x64"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3 layers",
        "tooltip": "Consistency Models (openai/diffusers-ct_imagenet64) implements Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) via ConsistencyModelPipeline (3 layers, D=768; 54 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Consistency Models Live Walkthrough",
          "narration": "Traces Consistency Models across Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow) (3 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openai_diffusers_ct_imag.spotlight",
          "title": "Consistency Models: Distilled Text Prompt & Guidance Scale Cond",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = CLIP(prompt); w_emb = Sinusoid(w_cfg)",
          "narration": "Embeds text prompt alongside target CFG guidance scale w directly inside the student network. Configured on Consistency Models (D=768).",
          "insightCallout": "Transforms activations along PROMPT + W inside Few-Step Consistency & Trajectory Distilled Diffusion (LCM / Turbo / MeanFlow).",
          "contrastTag": "Consistency Models",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "playgroundai/playground-v2.5-1024px-aesthetic"
    ],
    "displayName": "Playground v2.5",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Playground v2.5 (playgroundai/playground-v2.5-1024px-aesthetic) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (12 layers, D=768; 20,793 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "playgroundai_playground_v2_5_1024px_aesthetic_arch",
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
        "tooltip": "Playground v2.5 (playgroundai/playground-v2.5-1024px-aesthetic) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionXLPipeline (12 layers, D=768; 20,793 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Playground v2.5 Live Walkthrough",
          "narration": "Traces Playground v2.5 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "playgroundai_playground_.spotlight",
          "title": "Playground v2.5: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Playground v2.5 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Playground v2.5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "prompthero/openjourney"
    ],
    "displayName": "openjourney",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "openjourney (prompthero/openjourney) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 6,714 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "prompthero_openjourney_arch",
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
        "tooltip": "openjourney (prompthero/openjourney) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 6,714 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "openjourney Live Walkthrough",
          "narration": "Traces openjourney across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "prompthero_openjourney_a.spotlight",
          "title": "openjourney: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on openjourney (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "openjourney",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "prs-eth/marigold-depth-v1-0"
    ],
    "displayName": "Marigold Depth",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "Marigold Depth (prs-eth/marigold-depth-v1-0) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via MarigoldDepthPipeline (23 layers, D=1024; 7,009 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "prs_eth_marigold_depth_v1_0_arch",
      "hidden": 1024,
      "layers": 23,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "96x96"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "23 layers / 16 heads",
        "tooltip": "Marigold Depth (prs-eth/marigold-depth-v1-0) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via MarigoldDepthPipeline (23 layers, D=1024; 7,009 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Marigold Depth Live Walkthrough",
          "narration": "Traces Marigold Depth across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (23 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "prs_eth_marigold_depth_v.spotlight",
          "title": "Marigold Depth: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Marigold Depth (D=1024).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "Marigold Depth",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "prs-eth/marigold-depth-v1-1"
    ],
    "displayName": "marigold-depth-v1-1",
    "extendsSubFamily": "vision.depth_estimation_and_dpt",
    "curatedSummary": "marigold-depth-v1-1 (prs-eth/marigold-depth-v1-1) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via MarigoldDepthPipeline (23 layers, D=1024; 7,254 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "prs_eth_marigold_depth_v1_1_arch",
      "hidden": 1024,
      "layers": 23,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "96x96"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "23 layers",
        "tooltip": "marigold-depth-v1-1 (prs-eth/marigold-depth-v1-1) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via MarigoldDepthPipeline (23 layers, D=1024; 7,254 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "marigold-depth-v1-1 Live Walkthrough",
          "narration": "Traces marigold-depth-v1-1 across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (23 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "prs_eth_marigold_depth_v.spotlight",
          "title": "marigold-depth-v1-1: Image Patchify + 2D Pos Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
          "narration": "Splits monocular RGB frame into ViT patches with positional grid. Configured on marigold-depth-v1-1 (D=1024).",
          "insightCallout": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro).",
          "contrastTag": "marigold-depth-v1-1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "rain1011/pyramid-flow-sd3"
    ],
    "displayName": "Pyramid Flow",
    "extendsSubFamily": "vision.diffusion_mmdit_flow_matching",
    "curatedSummary": "Pyramid Flow (rain1011/pyramid-flow-sd3) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "rain1011_pyramid_flow_sd3_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "MMDiT Rectified Flow",
        "tooltip": "Pyramid Flow (rain1011/pyramid-flow-sd3) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via MMDiT Rectified Flow Transformer (5 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Pyramid Flow Live Walkthrough",
          "narration": "Traces Pyramid Flow across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "rain1011_pyramid_flow_sd.spotlight",
          "title": "Pyramid Flow: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
          "narration": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Pyramid Flow (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage).",
          "contrastTag": "Pyramid Flow",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "riffusion/riffusion-model-v1"
    ],
    "displayName": "Riffusion v1",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Riffusion v1 (riffusion/riffusion-model-v1) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 664 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "riffusion_riffusion_model_v1_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 49408,
      "contextLength": 77,
      "resolution": "256px (32 latent)"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "Riffusion v1 (riffusion/riffusion-model-v1) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionPipeline (12 layers, D=768; 664 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Riffusion v1 Live Walkthrough",
          "narration": "Traces Riffusion v1 across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "riffusion_riffusion_mode.spotlight",
          "title": "Riffusion v1: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Riffusion v1 (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Riffusion v1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "runwayml/stable-diffusion-inpainting"
    ],
    "displayName": "Stable Diffusion Inpainting",
    "extendsSubFamily": "vision.diffusion_latent_unet",
    "curatedSummary": "Stable Diffusion Inpainting (runwayml/stable-diffusion-inpainting) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionInpaintPipeline (12 layers, D=768; 202,808 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "runwayml_stable_diffusion_inpainting_arch",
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
        "tooltip": "Stable Diffusion Inpainting (runwayml/stable-diffusion-inpainting) implements Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) via StableDiffusionInpaintPipeline (12 layers, D=768; 202,808 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Stable Diffusion Inpainting Live Walkthrough",
          "narration": "Traces Stable Diffusion Inpainting across Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "runwayml_stable_diffusio.spotlight",
          "title": "Stable Diffusion Inpainting: CLIP-L & OpenCLIP-G Prompt Encoders",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = Concat(CLIP_L(ids), OpenCLIP_G(ids))",
          "narration": "Encodes prompt text with dual frozen CLIP transformers (CLIP-L 768d + OpenCLIP-G 1280d = 2048d) plus pooled text embeddings. Configured on Stable Diffusion Inpainting (D=768).",
          "insightCallout": "Transforms activations along CLIP ENCODERS inside Latent U-Net Diffusion (SD 1.5 / SDXL / Kandinsky).",
          "contrastTag": "Stable Diffusion Inpaint",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "shi-labs/oneformer_ade20k_swin_large"
    ],
    "displayName": "OneFormer",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "OneFormer (shi-labs/oneformer_ade20k_swin_large) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via OneFormerForUniversalSegmentation (10 layers, D=256; 44,360 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "shi_labs_oneformer_ade20k_swin_large_arch",
      "hidden": 256,
      "layers": 10,
      "heads": 8,
      "contextLength": 77
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "10 layers / 8 heads",
        "tooltip": "OneFormer (shi-labs/oneformer_ade20k_swin_large) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via OneFormerForUniversalSegmentation (10 layers, D=256; 44,360 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "OneFormer Live Walkthrough",
          "narration": "Traces OneFormer across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (10 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "shi_labs_oneformer_ade20.spotlight",
          "title": "OneFormer: Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on OneFormer (D=256).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "OneFormer",
          "importance": 3
        }
      }
    ]
  }
])
