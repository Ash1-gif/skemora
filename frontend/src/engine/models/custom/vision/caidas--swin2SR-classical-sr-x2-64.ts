import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "caidas/swin2SR-classical-sr-x2-64",
  "archKey": "caidas_swin2sr_classical_sr_x2_64_arch",
  "family": "vision",
  "subfamilyId": "vision.super_resolution",
  "priority": "P4",
  "displayName": "SwinIR",
  "paperOrFamily": "caidas - Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)",
  "summary": "SwinIR (caidas/swin2SR-classical-sr-x2-64) implements Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) via Swin2SRForImageSuperResolution (6 layers, multi-stage latent tensor pipeline; 13,033 HF downloads).",
  "mechanisms": [
    "Swin2SRForImageSuperResolution backbone (swin2sr)",
    "6 layers with multi-stage latent tensor pipeline, 6 heads",
    "Subfamily family grammar: Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)"
  ],
  "defaultDims": {
    "layers": 6,
    "heads": 6,
    "resolution": "64x64"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "64x64"
      }
    ],
    "rightCallouts": [
      {
        "title": "6 layers / 6 heads",
        "detail": "multi-stage latent tensor pipeline - Swin2SRForImageSuperResolution"
      }
    ],
    "stageOverrides": {
      "sr_rstb": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Residual Shifted-Window Attention Groups (RSTB)",
            "sublabel": "[B, H_lr*W_lr, C]",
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
      "sr_up": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "PixelShuffle 2x/4x Sub-Pixel Convolution Upsampler",
            "sublabel": "[B, C_up, 4*H_lr, 4*W_lr]",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "SwinIR Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "sr_in",
        "archetype": "vision_vit",
        "headCount": 6
      },
      {
        "stageId": "sr_rstb",
        "archetype": "vision_vit",
        "headCount": 6
      },
      {
        "stageId": "sr_up",
        "archetype": "vae_causal_3d",
        "headCount": 6
      },
      {
        "stageId": "sr_head",
        "archetype": "vision_vit",
        "headCount": 6
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "SwinIR Live Walkthrough",
    "focusSummary": "Traces SwinIR across Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) (6 layers, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "sr_in": {
        "headline": "SwinIR: Shallow High-Res Feature Extraction Stem",
        "summary": "Extracts low-frequency color & edge features from the low-resolution input image. Configured on SwinIR (multi-stage latent tensor pipeline).",
        "formula": "F_0 = Conv2d_3x3(I_lr)",
        "intuition": "Transforms activations along SHALLOW STEM inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)."
      },
      "sr_rstb": {
        "headline": "SwinIR: Residual Shifted-Window Attention Groups (RSTB)",
        "summary": "Chains multiple Shifted-Window Swin Transformer blocks with residual 3x3 convolutions preserving fine sub-pixel texture correlations. Configured on SwinIR (multi-stage latent tensor pipeline).",
        "formula": "F_deep = F_0 + Conv3x3(Sum_i SwinWindowBlock_i(F_0))",
        "intuition": "Transforms activations along SWIN RSTB inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)."
      },
      "sr_up": {
        "headline": "SwinIR: PixelShuffle 2x/4x Sub-Pixel Convolution Upsampler",
        "summary": "Rearranges dense channel-folded features cleanly into 2x or 4x spatial pixel grids free of checkerboard artifacts. Configured on SwinIR (multi-stage latent tensor pipeline).",
        "formula": "F_hr = PixelShuffle_r(Conv3x3(F_0 + F_deep))",
        "intuition": "Transforms activations along PIXELSHUFFLE inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)."
      },
      "sr_head": {
        "headline": "SwinIR: ConvLast RGB High-Resolution Synthesis",
        "summary": "Final 3x3 RGB convolution producing super-resolved output image. Configured on SwinIR (multi-stage latent tensor pipeline).",
        "formula": "I_hr = Conv3x3(F_hr) + BilinearUp(I_lr)",
        "intuition": "Transforms activations along HR RGB OUT inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)."
      }
    }
  }
})
