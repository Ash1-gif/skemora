import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/vit-base-patch16-224",
  "archKey": "google_vit_base_patch16_224_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P0",
  "displayName": "ViT Base Patch16",
  "paperOrFamily": "google - Isotropic Patch Vision Transformer (ViT)",
  "summary": "ViT Base Patch16 (google/vit-base-patch16-224) implements Isotropic Patch Vision Transformer (ViT) via ViTForImageClassification (12 layers, D=768; 6,925,077 HF downloads).",
  "mechanisms": [
    "ViTForImageClassification backbone (vit)",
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
        "detail": "D=768 - ViTForImageClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ViT Base Patch16 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ViT Base Patch16 Live Walkthrough",
    "focusSummary": "Traces ViT Base Patch16 across Isotropic Patch Vision Transformer (ViT) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
