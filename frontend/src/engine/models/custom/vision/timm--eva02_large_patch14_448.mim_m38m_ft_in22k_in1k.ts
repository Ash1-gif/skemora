import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "timm/eva02_large_patch14_448.mim_m38m_ft_in22k_in1k",
  "archKey": "timm_eva02_large_patch14_448_mim_m38m_ft_in22k_in1k_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P3",
  "displayName": "EVA-02",
  "paperOrFamily": "timm - Isotropic Patch Vision Transformer (ViT)",
  "summary": "EVA-02 (timm/eva02_large_patch14_448.mim_m38m_ft_in22k_in1k) implements Isotropic Patch Vision Transformer (ViT) via Isotropic Patch Vision (3 architectural stages, multi-stage latent tensor pipeline; 47,438 HF downloads).",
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
    "focusLabel": "EVA-02 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "EVA-02 Live Walkthrough",
    "focusSummary": "Traces EVA-02 across Isotropic Patch Vision Transformer (ViT) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
