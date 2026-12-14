import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "timm/inception_v3.tv_in1k",
  "archKey": "timm_inception_v3_tv_in1k_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P3",
  "displayName": "Inception v3",
  "paperOrFamily": "timm - Isotropic Patch Vision Transformer (ViT)",
  "summary": "Inception v3 (timm/inception_v3.tv_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 24,987 HF downloads).",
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
    "focusLabel": "Inception v3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Inception v3 Live Walkthrough",
    "focusSummary": "Traces Inception v3 across Isotropic Patch Vision Transformer (ViT) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
