import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "depth-anything/DA3NESTED-GIANT-LARGE-1.1",
  "archKey": "depth_anything_da3nested_giant_large_1_1_arch",
  "family": "vision",
  "subfamilyId": "vision.depth_estimation_and_dpt",
  "priority": "P2",
  "displayName": "Depth Anything 3 Nested Giant Large 1.1",
  "paperOrFamily": "depth-anything - Dense Prediction Transformer (DPT / DepthAnything / DepthPro)",
  "summary": "Depth Anything 3 Nested Giant Large 1.1 (depth-anything/DA3NESTED-GIANT-LARGE-1.1) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via Dense Prediction Transformer (4 architectural stages, multi-stage latent tensor pipeline; 197,485 HF downloads).",
  "mechanisms": [
    "Dense Prediction Transformer backbone (depth_estimation_and_dpt)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Dense Prediction Transformer (DPT / DepthAnything / DepthPro)"
  ],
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
        "title": "Dense Prediction Transformer",
        "detail": "Dense Prediction Transformer"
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
    "focusLabel": "Depth Anything 3 Nested Giant Large 1.1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "dpt_in",
        "archetype": "vision_vit"
      },
      {
        "stageId": "dpt_vit",
        "archetype": "vision_vit"
      },
      {
        "stageId": "dpt_neck",
        "archetype": "unet_pyramid"
      },
      {
        "stageId": "dpt_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Depth Anything 3 Nested Giant Large 1.1 Live Walkthrough",
    "focusSummary": "Traces Depth Anything 3 Nested Giant Large 1.1 across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "dpt_in": {
        "headline": "Depth Anything 3 Nested Giant Large 1.1: Image Patchify + 2D Pos Stem",
        "summary": "Splits monocular RGB frame into ViT patches with positional grid. Configured on Depth Anything 3 Nested Giant Large 1.1 (multi-stage latent tensor pipeline).",
        "formula": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
        "intuition": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_vit": {
        "headline": "Depth Anything 3 Nested Giant Large 1.1: Multi-Hook DINOv2 / ViT Backbone",
        "summary": "Extracts intermediate spatial token tensors at 4 depths capturing fine edges early and metric geometry late. Configured on Depth Anything 3 Nested Giant Large 1.1 (multi-stage latent tensor pipeline).",
        "formula": "H_hooks = Extract(ViT_L(X_0), layers=[3, 6, 9, 12])",
        "intuition": "Transforms activations along DINOV2 VIT inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_neck": {
        "headline": "Depth Anything 3 Nested Giant Large 1.1: DPT Reassemble + Residual Feature Fusion (RefineNet)",
        "summary": "Unflattens 1D tokens back to 2D spatial grids at 4 resolutions and fuses progressively bottom-up via RefineNet residual convolutions. Configured on Depth Anything 3 Nested Giant Large 1.1 (multi-stage latent tensor pipeline).",
        "formula": "F_fuse = ResidualConvUp(Reassemble_scale_s(H_hook_s))",
        "intuition": "Transforms activations along DPT NECK inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_head": {
        "headline": "Depth Anything 3 Nested Giant Large 1.1: Monocular Depth / Surface Normal Conv Head",
        "summary": "Upsamples fused features to full input resolution predicting smooth relative/metric depth per pixel. Configured on Depth Anything 3 Nested Giant Large 1.1 (multi-stage latent tensor pipeline).",
        "formula": "Depth = Softplus(Conv3x3(Interp2x(Conv3x3(F_fuse))))",
        "intuition": "Transforms activations along DEPTH HEAD inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      }
    }
  }
})
