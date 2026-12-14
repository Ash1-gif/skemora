import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "timm/tf_efficientnetv2_l.in21k_ft_in1k",
  "archKey": "timm_tf_efficientnetv2_l_in21k_ft_in1k_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P4",
  "displayName": "EfficientNetV2",
  "paperOrFamily": "timm - Isotropic Patch Vision Transformer (ViT)",
  "summary": "EfficientNetV2 (timm/tf_efficientnetv2_l.in21k_ft_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 14,926 HF downloads).",
  "mechanisms": [
    "Isotropic Patch Vision backbone (isotropic_vit)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Isotropic Patch Vision Transformer (ViT)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Isotropic Patch Vision"
      }
    ],
    "rightCallouts": [
      {
        "title": "Isotropic Patch Vision",
        "detail": "Isotropic Patch Vision"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "EfficientNetV2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "EfficientNetV2 Live Walkthrough",
    "focusSummary": "Traces EfficientNetV2 across Isotropic Patch Vision Transformer (ViT) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
