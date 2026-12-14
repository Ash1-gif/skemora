import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/efficientnet-b7",
  "archKey": "google_efficientnet_b7_arch",
  "family": "vision",
  "subfamilyId": "vision.mobile_inverted_cnn",
  "priority": "P4",
  "displayName": "EfficientNet-B7",
  "paperOrFamily": "google - Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)",
  "summary": "EfficientNet-B7 (google/efficientnet-b7) implements Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) via EfficientNetForImageClassification (4 architectural stages, D=2560; 11,627 HF downloads).",
  "mechanisms": [
    "EfficientNetForImageClassification backbone (efficientnet)",
    "4 architectural stages with D=2560",
    "Subfamily family grammar: Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 2560,
    "resolution": "600x600"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "600x600"
      }
    ],
    "rightCallouts": [
      {
        "title": "Depthwise Separable",
        "detail": "D=2560 - EfficientNetForImageClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "EfficientNet-B7 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "mb_stem",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mb_ir",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mb_fuse",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mb_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "EfficientNet-B7 Live Walkthrough",
    "focusSummary": "Traces EfficientNet-B7 across Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) (4 architectural stages, D=2560).",
    "stageNarrations": {
      "mb_stem": {
        "headline": "EfficientNet-B7: Edge 3x3 Depthwise Stem & Channel Expand",
        "summary": "Lightweight initial convolution designed for mobile & microcontroller power budgets. Configured on EfficientNet-B7 (D=2560).",
        "formula": "h_0 = Hardswish(BN(Conv3x3_s2(I)))",
        "intuition": "Transforms activations along MOBILE STEM inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)."
      },
      "mb_ir": {
        "headline": "EfficientNet-B7: MBConv Inverted Residual + Squeeze-Excitation",
        "summary": "Expands narrow residual stream 4x-6x into depthwise 3x3 spatial filter, applies Squeeze-and-Excitation channel attention, and compresses back. Configured on EfficientNet-B7 (D=2560).",
        "formula": "y = x + Proj_1x1(SE(DWConv_3x3(Expand_1x1(x))))",
        "intuition": "Transforms activations along MBCONV + SE inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)."
      },
      "mb_fuse": {
        "headline": "EfficientNet-B7: 1x1 High-Channel Feature Mixing & Pool",
        "summary": "Lifts compact final bottleneck channels to 1280 before global pooling. Configured on EfficientNet-B7 (D=2560).",
        "formula": "z = Mean_{h,w}(Hardswish(Conv1x1(h_final)))",
        "intuition": "Transforms activations along CONV 1x1 POOL inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)."
      },
      "mb_head": {
        "headline": "EfficientNet-B7: Dropout & Edge Classifier Head",
        "summary": "Low-FLOP linear projection into final mobile predictions. Configured on EfficientNet-B7 (D=2560).",
        "formula": "logits = Classifier(Dropout(z))",
        "intuition": "Transforms activations along EDGE HEAD inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)."
      }
    }
  }
})
