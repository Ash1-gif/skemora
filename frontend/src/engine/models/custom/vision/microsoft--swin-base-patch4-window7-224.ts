import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/swin-base-patch4-window7-224",
  "archKey": "microsoft_swin_base_patch4_window7_224_arch",
  "family": "vision",
  "subfamilyId": "vision.hierarchical_transformer",
  "priority": "P3",
  "displayName": "Swin Transformer Base",
  "paperOrFamily": "microsoft - Hierarchical Spatial Pyramid Vision Transformer",
  "summary": "Swin Transformer Base (microsoft/swin-base-patch4-window7-224) implements Hierarchical Spatial Pyramid Vision Transformer via SwinForImageClassification (3 architectural stages, multi-stage latent tensor pipeline; 38,982 HF downloads).",
  "mechanisms": [
    "SwinForImageClassification backbone (swin)",
    "3 architectural stages with multi-stage latent tensor pipeline, 4 heads",
    "Subfamily family grammar: Hierarchical Spatial Pyramid Vision Transformer"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "heads": 4,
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
        "title": "Hierarchical Spatial / 4 heads",
        "detail": "multi-stage latent tensor pipeline - SwinForImageClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Swin Transformer Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Swin Transformer Base Live Walkthrough",
    "focusSummary": "Traces Swin Transformer Base across Hierarchical Spatial Pyramid Vision Transformer (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
