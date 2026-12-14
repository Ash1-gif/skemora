import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/dino-vits16",
  "archKey": "facebook_dino_vits16_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P3",
  "displayName": "DINO ViT-S/16",
  "paperOrFamily": "facebook - Isotropic Patch Vision Transformer (ViT)",
  "summary": "DINO ViT-S/16 (facebook/dino-vits16) implements Isotropic Patch Vision Transformer (ViT) via ViTModel (12 layers, D=384; 37,727 HF downloads).",
  "mechanisms": [
    "ViTModel backbone (vit)",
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
    "intermediate": 1536,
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
        "title": "12 layers / 6 heads",
        "detail": "D=384 - ViTModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DINO ViT-S/16 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DINO ViT-S/16 Live Walkthrough",
    "focusSummary": "Traces DINO ViT-S/16 across Isotropic Patch Vision Transformer (ViT) (12 layers, D=384).",
    "stageNarrations": {}
  }
})
