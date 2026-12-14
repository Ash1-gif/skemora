import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "timm/mobilenetv3_large_100.ra_in1k",
  "archKey": "timm_mobilenetv3_large_100_ra_in1k_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P3",
  "displayName": "MobileNetV3",
  "paperOrFamily": "timm - Isotropic Patch Vision Transformer (ViT)",
  "summary": "MobileNetV3 (timm/mobilenetv3_large_100.ra_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 108,917 HF downloads).",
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
    "focusLabel": "MobileNetV3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MobileNetV3 Live Walkthrough",
    "focusSummary": "Traces MobileNetV3 across Isotropic Patch Vision Transformer (ViT) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
