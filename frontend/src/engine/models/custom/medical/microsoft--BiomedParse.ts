import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/BiomedParse",
  "archKey": "microsoft_biomedparse_arch",
  "family": "medical",
  "subfamilyId": "medical.medical_segmentation",
  "priority": "P4",
  "displayName": "MedImageParse",
  "paperOrFamily": "microsoft - Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR)",
  "summary": "MedImageParse (microsoft/BiomedParse) implements Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) via Volumetric Skip U-Net & 3D (4 architectural stages, multi-stage latent tensor pipeline; 5,145 HF downloads).",
  "mechanisms": [
    "Volumetric Skip U-Net & 3D backbone (medical_segmentation)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR)"
  ],
  "diagram2d": {
    "inputLabel": "2D X-ray, 3D CT/MRI volumes, WSI tiles, or EHR timelines",
    "outputLabel": "Diagnostic logits, 3D organ masks, reports, or hazard curves",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Volumetric Skip U-Net & 3D"
      }
    ],
    "rightCallouts": [
      {
        "title": "Volumetric Skip U-Net & 3D",
        "detail": "Volumetric Skip U-Net & 3D"
      }
    ],
    "stageOverrides": {
      "med_enc": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Multi-Scale 3D U-Net / SwinUNETR Hierarchical Encoder Pyramid",
            "sublabel": "[B, D_bot, d, h, w]",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "sattn",
            "label": "Spatial Self & Cross-Attn",
            "kind": "attn"
          },
          {
            "idSuffix": "resample",
            "label": "2x Strided Downsample Conv",
            "kind": "pool"
          }
        ]
      },
      "med_dec": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Deeply Supervised Multi-Resolution 3D Skip Localization Decoder",
            "sublabel": "[B, C_dec, D, H, W]",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "sattn",
            "label": "Spatial Self & Cross-Attn",
            "kind": "attn"
          },
          {
            "idSuffix": "resample",
            "label": "2x Nearest Upsample + Skip",
            "kind": "pool"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "MedImageParse Tensor Flow",
    "layoutStyle": "hourglass_unet",
    "stages": [
      {
        "stageId": "med_in",
        "archetype": "vision_vit"
      },
      {
        "stageId": "med_enc",
        "archetype": "unet_pyramid",
        "skipToStageId": "med_dec",
        "bridgeLabel": "U-Net Skip Residuals"
      },
      {
        "stageId": "med_dec",
        "archetype": "unet_pyramid"
      },
      {
        "stageId": "med_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "MedImageParse Live Walkthrough",
    "focusSummary": "Traces MedImageParse across Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "med_in": {
        "headline": "MedImageParse: Anisotropic Self-Configuring Medical Spacing Stem (nnU-Net)",
        "summary": "Applies self-configured patch topology and InstanceNorm stabilizing per-patient MRI intensity shifts. Configured on MedImageParse (multi-stage latent tensor pipeline).",
        "formula": "F_0 = InstanceNorm_LeakyReLU(Conv3D_Stem(Scan))",
        "intuition": "Transforms activations along NNUNET SPACING STEM inside Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR)."
      },
      "med_enc": {
        "headline": "MedImageParse: Multi-Scale 3D U-Net / SwinUNETR Hierarchical Encoder Pyramid",
        "summary": "Extracts high-resolution anatomical boundaries and global organ relationships across 5 progressive downsampling resolutions. Configured on MedImageParse (multi-stage latent tensor pipeline).",
        "formula": "S_1..S_5, B = 3D_Encoder_Downsample(F_0) [Preserves full skip taps]",
        "intuition": "Transforms activations along 3D U-NET / SWIN ENC inside Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR)."
      },
      "med_dec": {
        "headline": "MedImageParse: Deeply Supervised Multi-Resolution 3D Skip Localization Decoder",
        "summary": "Combines coarse anatomical localization with pixel-crisp fine skip edges and attaches auxiliary deep-supervision heads at multiple scales. Configured on MedImageParse (multi-stage latent tensor pipeline).",
        "formula": "U_k = Conv3D([ConvTranspose(U_{k+1}), S_k]) [+ DeepSupAuxHeads]",
        "intuition": "Transforms activations along DEEP SUP U-NET DEC inside Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR)."
      },
      "med_head": {
        "headline": "MedImageParse: Multi-Organ Voxelwise Dice + Cross-Entropy Mask Head",
        "summary": "Delivers sub-millimeter 3D tumor, vessel, and multi-organ contours ready for radiotherapy planning and surgery. Configured on MedImageParse (multi-stage latent tensor pipeline).",
        "formula": "SegMask = Argmax_c(Softmax(Conv1x1x1(U_final)))",
        "intuition": "Transforms activations along 3D ORGAN MASK HEAD inside Volumetric Skip U-Net & 3D SwinUNETR Segmentation (nnU-Net / SwinUNETR / UNETR)."
      }
    }
  }
})
