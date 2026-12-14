import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "prs-eth/marigold-depth-v1-1",
  "archKey": "prs_eth_marigold_depth_v1_1_arch",
  "family": "vision",
  "subfamilyId": "vision.depth_estimation_and_dpt",
  "priority": "P4",
  "displayName": "marigold-depth-v1-1",
  "paperOrFamily": "prs-eth - Dense Prediction Transformer (DPT / DepthAnything / DepthPro)",
  "summary": "marigold-depth-v1-1 (prs-eth/marigold-depth-v1-1) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via MarigoldDepthPipeline (23 layers, D=1024; 7,254 HF downloads).",
  "mechanisms": [
    "MarigoldDepthPipeline backbone (MarigoldDepthPipeline)",
    "23 layers with D=1024",
    "Subfamily family grammar: Dense Prediction Transformer (DPT / DepthAnything / DepthPro)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 23,
    "intermediate": 4096,
    "vocab": 49408,
    "contextLength": 77,
    "resolution": "96x96"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "96x96"
      }
    ],
    "rightCallouts": [
      {
        "title": "23 layers",
        "detail": "D=1024 - MarigoldDepthPipeline"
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
            "sublabel": "D=1024",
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
            "sublabel": "D=1024",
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
    "focusLabel": "marigold-depth-v1-1 Tensor Flow",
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
    "tourTitle": "marigold-depth-v1-1 Live Walkthrough",
    "focusSummary": "Traces marigold-depth-v1-1 across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (23 layers, D=1024).",
    "stageNarrations": {
      "dpt_in": {
        "headline": "marigold-depth-v1-1: Image Patchify + 2D Pos Stem",
        "summary": "Splits monocular RGB frame into ViT patches with positional grid. Configured on marigold-depth-v1-1 (D=1024).",
        "formula": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
        "intuition": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_vit": {
        "headline": "marigold-depth-v1-1: Multi-Hook DINOv2 / ViT Backbone",
        "summary": "Extracts intermediate spatial token tensors at 4 depths capturing fine edges early and metric geometry late. Configured on marigold-depth-v1-1 (D=1024).",
        "formula": "H_hooks = Extract(ViT_L(X_0), layers=[3, 6, 9, 12])",
        "intuition": "Transforms activations along DINOV2 VIT inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_neck": {
        "headline": "marigold-depth-v1-1: DPT Reassemble + Residual Feature Fusion (RefineNet)",
        "summary": "Unflattens 1D tokens back to 2D spatial grids at 4 resolutions and fuses progressively bottom-up via RefineNet residual convolutions. Configured on marigold-depth-v1-1 (D=1024).",
        "formula": "F_fuse = ResidualConvUp(Reassemble_scale_s(H_hook_s))",
        "intuition": "Transforms activations along DPT NECK inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_head": {
        "headline": "marigold-depth-v1-1: Monocular Depth / Surface Normal Conv Head",
        "summary": "Upsamples fused features to full input resolution predicting smooth relative/metric depth per pixel. Configured on marigold-depth-v1-1 (D=1024).",
        "formula": "Depth = Softplus(Conv3x3(Interp2x(Conv3x3(F_fuse))))",
        "intuition": "Transforms activations along DEPTH HEAD inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      }
    }
  }
})
