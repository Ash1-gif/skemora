import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Intel/dpt-hybrid-midas",
  "archKey": "intel_dpt_hybrid_midas_arch",
  "family": "vision",
  "subfamilyId": "vision.depth_estimation_and_dpt",
  "priority": "P3",
  "displayName": "DPT Hybrid MiDaS",
  "paperOrFamily": "Intel - Dense Prediction Transformer (DPT / DepthAnything / DepthPro)",
  "summary": "DPT Hybrid MiDaS (Intel/dpt-hybrid-midas) implements Dense Prediction Transformer (DPT / DepthAnything / DepthPro) via DPTForDepthEstimation (12 layers, D=768; 77,703 HF downloads).",
  "mechanisms": [
    "DPTForDepthEstimation backbone (dpt)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Dense Prediction Transformer (DPT / DepthAnything / DepthPro)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "resolution": "384x384"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "384x384"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - DPTForDepthEstimation"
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
            "sublabel": "D=768",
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
            "sublabel": "D=768",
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
    "focusLabel": "DPT Hybrid MiDaS Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "dpt_in",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "dpt_vit",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "dpt_neck",
        "archetype": "unet_pyramid",
        "headCount": 12
      },
      {
        "stageId": "dpt_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "DPT Hybrid MiDaS Live Walkthrough",
    "focusSummary": "Traces DPT Hybrid MiDaS across Dense Prediction Transformer (DPT / DepthAnything / DepthPro) (12 layers, D=768).",
    "stageNarrations": {
      "dpt_in": {
        "headline": "DPT Hybrid MiDaS: Image Patchify + 2D Pos Stem",
        "summary": "Splits monocular RGB frame into ViT patches with positional grid. Configured on DPT Hybrid MiDaS (D=768).",
        "formula": "X_0 = Concat([CLS], PatchEmbed(I) + Pos2D)",
        "intuition": "Transforms activations along PATCH EMBED inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_vit": {
        "headline": "DPT Hybrid MiDaS: Multi-Hook DINOv2 / ViT Backbone",
        "summary": "Extracts intermediate spatial token tensors at 4 depths capturing fine edges early and metric geometry late. Configured on DPT Hybrid MiDaS (D=768).",
        "formula": "H_hooks = Extract(ViT_L(X_0), layers=[3, 6, 9, 12])",
        "intuition": "Transforms activations along DINOV2 VIT inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_neck": {
        "headline": "DPT Hybrid MiDaS: DPT Reassemble + Residual Feature Fusion (RefineNet)",
        "summary": "Unflattens 1D tokens back to 2D spatial grids at 4 resolutions and fuses progressively bottom-up via RefineNet residual convolutions. Configured on DPT Hybrid MiDaS (D=768).",
        "formula": "F_fuse = ResidualConvUp(Reassemble_scale_s(H_hook_s))",
        "intuition": "Transforms activations along DPT NECK inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      },
      "dpt_head": {
        "headline": "DPT Hybrid MiDaS: Monocular Depth / Surface Normal Conv Head",
        "summary": "Upsamples fused features to full input resolution predicting smooth relative/metric depth per pixel. Configured on DPT Hybrid MiDaS (D=768).",
        "formula": "Depth = Softplus(Conv3x3(Interp2x(Conv3x3(F_fuse))))",
        "intuition": "Transforms activations along DEPTH HEAD inside Dense Prediction Transformer (DPT / DepthAnything / DepthPro)."
      }
    }
  }
})
