import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/dino-vitb16",
  "archKey": "facebook_dino_vitb16_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P2",
  "displayName": "dino-vitb16",
  "paperOrFamily": "facebook - Isotropic Patch Vision Transformer (ViT)",
  "summary": "dino-vitb16 (facebook/dino-vitb16) implements Isotropic Patch Vision Transformer (ViT) via ViTModel (12 layers, D=768; 666,403 HF downloads).",
  "mechanisms": [
    "ViTModel backbone (vit)",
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
    "intermediate": 3072,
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - ViTModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "dino-vitb16 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "dino-vitb16 Live Walkthrough",
    "focusSummary": "Traces dino-vitb16 across Isotropic Patch Vision Transformer (ViT) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
