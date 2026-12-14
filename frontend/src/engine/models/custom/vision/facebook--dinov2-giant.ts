import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/dinov2-giant",
  "archKey": "facebook_dinov2_giant_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P2",
  "displayName": "DINOv2 Giant",
  "paperOrFamily": "facebook - Isotropic Patch Vision Transformer (ViT)",
  "summary": "DINOv2 Giant (facebook/dinov2-giant) implements Isotropic Patch Vision Transformer (ViT) via Dinov2Model (40 layers, D=1536; 270,243 HF downloads).",
  "mechanisms": [
    "Dinov2Model backbone (dinov2)",
    "40 layers with D=1536, 24 heads",
    "Subfamily family grammar: Isotropic Patch Vision Transformer (ViT)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1536,
    "layers": 40,
    "heads": 24,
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
        "title": "40 layers / 24 heads",
        "detail": "D=1536 - Dinov2Model"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DINOv2 Giant Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DINOv2 Giant Live Walkthrough",
    "focusSummary": "Traces DINOv2 Giant across Isotropic Patch Vision Transformer (ViT) (40 layers, D=1536).",
    "stageNarrations": {}
  }
})
