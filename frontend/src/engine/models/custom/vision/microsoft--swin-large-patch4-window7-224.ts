import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/swin-large-patch4-window7-224",
  "archKey": "microsoft_swin_large_patch4_window7_224_arch",
  "family": "vision",
  "subfamilyId": "vision.hierarchical_transformer",
  "priority": "P5",
  "displayName": "Swin Transformer / ConvNeXt / ResNet / EfficientNetV2",
  "paperOrFamily": "microsoft - Hierarchical Spatial Pyramid Vision Transformer",
  "summary": "Swin Transformer / ConvNeXt / ResNet / EfficientNetV2 (microsoft/swin-large-patch4-window7-224) implements Hierarchical Spatial Pyramid Vision Transformer via SwinForImageClassification (3 architectural stages, multi-stage latent tensor pipeline; 1,747 HF downloads).",
  "mechanisms": [
    "SwinForImageClassification backbone (swin)",
    "3 architectural stages with multi-stage latent tensor pipeline, 6 heads",
    "Subfamily family grammar: Hierarchical Spatial Pyramid Vision Transformer"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "heads": 6,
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
        "title": "Hierarchical Spatial / 6 heads",
        "detail": "multi-stage latent tensor pipeline - SwinForImageClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Swin Transformer / ConvNeXt / ResNet / EfficientNetV2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Swin Transformer / ConvNeXt / ResNet / EfficientNetV2 Live Walkthrough",
    "focusSummary": "Traces Swin Transformer / ConvNeXt / ResNet / EfficientNetV2 across Hierarchical Spatial Pyramid Vision Transformer (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
