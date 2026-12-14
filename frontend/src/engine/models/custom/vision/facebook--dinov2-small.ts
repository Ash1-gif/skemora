import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/dinov2-small",
  "archKey": "facebook_dinov2_small_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P1",
  "displayName": "dinov2-small",
  "paperOrFamily": "facebook - Isotropic Patch Vision Transformer (ViT)",
  "summary": "dinov2-small (facebook/dinov2-small) implements Isotropic Patch Vision Transformer (ViT) via Dinov2Model (12 layers, D=384; 2,295,650 HF downloads).",
  "mechanisms": [
    "Dinov2Model backbone (dinov2)",
    "12 layers with D=384, 6 heads",
    "Subfamily family grammar: Isotropic Patch Vision Transformer (ViT)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 384,
    "layers": 12,
    "heads": 6,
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
        "title": "12 layers / 6 heads",
        "detail": "D=384 - Dinov2Model"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "dinov2-small Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "dinov2-small Live Walkthrough",
    "focusSummary": "Traces dinov2-small across Isotropic Patch Vision Transformer (ViT) (12 layers, D=384).",
    "stageNarrations": {}
  }
})
