import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "lpiccinelli/unidepth-v2-vitl14",
  "archKey": "lpiccinelli_unidepth_v2_vitl14_arch",
  "family": "vision",
  "subfamilyId": "vision.depth_estimation_and_dpt",
  "priority": "P2",
  "displayName": "UniDepth",
  "paperOrFamily": "lpiccinelli - Dense Prediction Transformer (DPT / DepthAnything / DepthPro)",
  "summary": "UniDepth (lpiccinelli/unidepth-v2-vitl14) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 425,447 HF downloads).",
  "mechanisms": [
    "Dense Prediction Transformer backbone (depth_estimation_and_dpt)",
    "4 architectural stages with multi-stage latent tensor pipeline, 8 heads",
    "Subfamily family grammar: Dense Prediction Transformer (DPT / DepthAnything / DepthPro)"
  ],
  "defaultDims": {
    "heads": 8
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Dense Prediction Transformer"
      }
    ],
    "rightCallouts": [
      {
        "title": "Dense Prediction / 8 heads",
        "detail": "multi-stage latent tensor pipeline - Dense Prediction Transformer"
      }
    ],
    "stageOverrides": {
      "dpt_vit": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Multi-Hook DINOv2 / ViT Backbone",
            "sublabel": "4x [B, N_p + 1, D_enc]",
            "kind": "attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "Feed Forward MLP",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          }
        ]
      },
      "dpt_neck": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "DPT Reassemble + Residual Feature Fusion (RefineNet)",
            "sublabel": "[B, 256, H/2, W/2]",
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
    "focusLabel": "UniDepth Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "dpt_in",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "dpt_vit",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "dpt_neck",
        "archetype": "unet_pyramid",
        "headCount": 8
      },
      {
        "stageId": "dpt_head",
        "archetype": "vision_vit",
        "headCount": 8
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "UniDepth Live Walkthrough",
    "focusSummary": "Traces UniDepth across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "dpt_in": {
        "headline": "UniDepth: Image Patchify + 2D Pos Stem",
        "summary": "Splits monocular RGB frame into ViT patches with positional grid. Configured on UniDepth (multi-stage latent tensor pipeline).",
        "formula": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
        "intuition": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_vit": {
        "headline": "UniDepth: Multi-Hook DINOv2 / ViT Backbone",
        "summary": "Extracts intermediate spatial token tensors at 4 depths capturing fine edges early and metric geometry late. Configured on UniDepth (multi-stage latent tensor pipeline).",
        "formula": "H_hooks = Extract(ViT_L(X_0), layers=[3, 6, 9, 12])",
        "intuition": "Transforms activations along DINOV2 VIT inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_neck": {
        "headline": "UniDepth: DPT Reassemble + Residual Feature Fusion (RefineNet)",
        "summary": "Unflattens 1D tokens back to 2D spatial grids at 4 resolutions and fuses progressively bottom-up via RefineNet residual convolutions. Configured on UniDepth (multi-stage latent tensor pipeline).",
        "formula": "F_fuse = ResidualConvUp(Reassemble_scale_s(H_hook_s))",
        "intuition": "Transforms activations along DPT NECK inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_head": {
        "headline": "UniDepth: Monocular Depth / Surface Normal Conv Head",
        "summary": "Upsamples fused features to full input resolution predicting smooth relative/metric depth per pixel. Configured on UniDepth (multi-stage latent tensor pipeline).",
        "formula": "Depth = Softplus(Conv3x3(Interp2x(Conv3x3(F_fuse))))",
        "intuition": "Transforms activations along DEPTH HEAD inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      }
    }
  }
})
