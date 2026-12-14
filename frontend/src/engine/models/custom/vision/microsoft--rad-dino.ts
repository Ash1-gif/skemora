import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/rad-dino",
  "archKey": "microsoft_rad_dino_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P3",
  "displayName": "rad-dino",
  "paperOrFamily": "microsoft - Isotropic Patch Vision Transformer (ViT)",
  "summary": "rad-dino (microsoft/rad-dino) implements Isotropic Patch Vision Transformer (ViT) via Dinov2Model (12 layers, D=768; 67,975 HF downloads).",
  "mechanisms": [
    "Dinov2Model backbone (dinov2)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Isotropic Patch Vision Transformer (ViT)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "resolution": "518x518"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "518x518"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - Dinov2Model"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "rad-dino Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "rad-dino Live Walkthrough",
    "focusSummary": "Traces rad-dino across Isotropic Patch Vision Transformer (ViT) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
