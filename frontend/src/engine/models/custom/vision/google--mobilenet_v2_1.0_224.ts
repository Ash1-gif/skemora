import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/mobilenet_v2_1.0_224",
  "archKey": "google_mobilenet_v2_1_0_224_arch",
  "family": "vision",
  "subfamilyId": "vision.mobile_inverted_cnn",
  "priority": "P2",
  "displayName": "MobileNetV2",
  "paperOrFamily": "google - Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)",
  "summary": "MobileNetV2 (google/mobilenet_v2_1.0_224) implements Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) via MobileNetV2ForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 127,247 HF downloads).",
  "mechanisms": [
    "MobileNetV2ForImageClassification backbone (mobilenet_v2)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "resolution": "224x224"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "224x224"
      }
    ],
    "rightCallouts": [
      {
        "title": "Depthwise Separable / Mobile",
        "detail": "MobileNetV2ForImageClassificat"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MobileNetV2 Tensor Flow",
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
    "tourTitle": "MobileNetV2 Live Walkthrough",
    "focusSummary": "Traces MobileNetV2 across Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "mb_stem": {
        "headline": "MobileNetV2: Edge 3x3 Depthwise Stem & Channel Expand",
        "summary": "Lightweight initial convolution designed for mobile & microcontroller power budgets. Configured on MobileNetV2 (multi-stage latent tensor pipeline).",
        "formula": "h_0 = Hardswish(BN(Conv3x3_s2(I)))",
        "intuition": "Transforms activations along MOBILE STEM inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)."
      },
      "mb_ir": {
        "headline": "MobileNetV2: MBConv Inverted Residual + Squeeze-Excitation",
        "summary": "Expands narrow residual stream 4x-6x into depthwise 3x3 spatial filter, applies Squeeze-and-Excitation channel attention, and compresses back. Configured on MobileNetV2 (multi-stage latent tensor pipeline).",
        "formula": "y = x + Proj_1x1(SE(DWConv_3x3(Expand_1x1(x))))",
        "intuition": "Transforms activations along MBCONV + SE inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)."
      },
      "mb_fuse": {
        "headline": "MobileNetV2: 1x1 High-Channel Feature Mixing & Pool",
        "summary": "Lifts compact final bottleneck channels to 1280 before global pooling. Configured on MobileNetV2 (multi-stage latent tensor pipeline).",
        "formula": "z = Mean_{h,w}(Hardswish(Conv1x1(h_final)))",
        "intuition": "Transforms activations along CONV 1x1 POOL inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)."
      },
      "mb_head": {
        "headline": "MobileNetV2: Dropout & Edge Classifier Head",
        "summary": "Low-FLOP linear projection into final mobile predictions. Configured on MobileNetV2 (multi-stage latent tensor pipeline).",
        "formula": "logits = Classifier(Dropout(z))",
        "intuition": "Transforms activations along EDGE HEAD inside Depthwise Separable / Mobile Hybrid CNN (MobileNet / EfficientNet)."
      }
    }
  }
})
