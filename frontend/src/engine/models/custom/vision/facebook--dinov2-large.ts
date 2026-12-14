import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/dinov2-large",
  "archKey": "facebook_dinov2_large_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P2",
  "displayName": "DINOv2 Large",
  "paperOrFamily": "facebook - Isotropic Patch Vision Transformer (ViT)",
  "summary": "DINOv2 Large (facebook/dinov2-large) implements Isotropic Patch Vision Transformer (ViT) via Dinov2Model (24 layers, D=1024; 669,935 HF downloads).",
  "mechanisms": [
    "Dinov2Model backbone (dinov2)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Isotropic Patch Vision Transformer (ViT)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - Dinov2Model"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DINOv2 Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DINOv2 Large Live Walkthrough",
    "focusSummary": "Traces DINOv2 Large across Isotropic Patch Vision Transformer (ViT) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
