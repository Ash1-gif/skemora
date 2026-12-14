import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/dinov2-base",
  "archKey": "facebook_dinov2_base_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P1",
  "displayName": "DINOv2 Base",
  "paperOrFamily": "facebook - Isotropic Patch Vision Transformer (ViT)",
  "summary": "DINOv2 Base (facebook/dinov2-base) implements Isotropic Patch Vision Transformer (ViT) via Dinov2Model (12 layers, D=768; 4,693,650 HF downloads).",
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
    "focusLabel": "DINOv2 Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DINOv2 Base Live Walkthrough",
    "focusSummary": "Traces DINOv2 Base across Isotropic Patch Vision Transformer (ViT) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
