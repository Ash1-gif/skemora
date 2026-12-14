import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ai-forever/Real-ESRGAN",
  "archKey": "ai_forever_real_esrgan_arch",
  "family": "vision",
  "subfamilyId": "vision.super_resolution",
  "priority": "P5",
  "displayName": "Real-ESRGAN",
  "paperOrFamily": "ai-forever - Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)",
  "summary": "Real-ESRGAN (ai-forever/Real-ESRGAN) implements Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) via Window-Attention PixelShuffle (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Window-Attention PixelShuffle backbone (super_resolution)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Window-Attention PixelShuffle"
      }
    ],
    "rightCallouts": [
      {
        "title": "Window-Attention",
        "detail": "Window-Attention PixelShuffle"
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
    "focusLabel": "Real-ESRGAN Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "sr_in",
        "archetype": "vision_vit"
      },
      {
        "stageId": "sr_rstb",
        "archetype": "vision_vit"
      },
      {
        "stageId": "sr_up",
        "archetype": "vae_causal_3d"
      },
      {
        "stageId": "sr_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Real-ESRGAN Live Walkthrough",
    "focusSummary": "Traces Real-ESRGAN across Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "sr_in": {
        "headline": "Real-ESRGAN: Shallow High-Res Feature Extraction Stem",
        "summary": "Extracts low-frequency color & edge features from the low-resolution input image. Configured on Real-ESRGAN (multi-stage latent tensor pipeline).",
        "formula": "F_0 = Conv2d_3x3(I_lr)",
        "intuition": "Transforms activations along SHALLOW STEM inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)."
      },
      "sr_rstb": {
        "headline": "Real-ESRGAN: Residual Shifted-Window Attention Groups (RSTB)",
        "summary": "Chains multiple Shifted-Window Swin Transformer blocks with residual 3x3 convolutions preserving fine sub-pixel texture correlations. Configured on Real-ESRGAN (multi-stage latent tensor pipeline).",
        "formula": "F_deep = F_0 + Conv3x3(Sum_i SwinWindowBlock_i(F_0))",
        "intuition": "Transforms activations along SWIN RSTB inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)."
      },
      "sr_up": {
        "headline": "Real-ESRGAN: PixelShuffle 2x/4x Sub-Pixel Convolution Upsampler",
        "summary": "Rearranges dense channel-folded features cleanly into 2x or 4x spatial pixel grids free of checkerboard artifacts. Configured on Real-ESRGAN (multi-stage latent tensor pipeline).",
        "formula": "F_hr = PixelShuffle_r(Conv3x3(F_0 + F_deep))",
        "intuition": "Transforms activations along PIXELSHUFFLE inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)."
      },
      "sr_head": {
        "headline": "Real-ESRGAN: ConvLast RGB High-Resolution Synthesis",
        "summary": "Final 3x3 RGB convolution producing super-resolved output image. Configured on Real-ESRGAN (multi-stage latent tensor pipeline).",
        "formula": "I_hr = Conv3x3(F_hr) + BilinearUp(I_lr)",
        "intuition": "Transforms activations along HR RGB OUT inside Window-Attention PixelShuffle Super-Resolution (Swin2SR / EDSR)."
      }
    }
  }
})
