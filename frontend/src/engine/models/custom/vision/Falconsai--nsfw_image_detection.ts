import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Falconsai/nsfw_image_detection",
  "archKey": "falconsai_nsfw_image_detection_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P1",
  "displayName": "nsfw_image_detection",
  "paperOrFamily": "Falconsai - Isotropic Patch Vision Transformer (ViT)",
  "summary": "nsfw_image_detection (Falconsai/nsfw_image_detection) implements Isotropic Patch Vision Transformer (ViT) via ViTForImageClassification (12 layers, D=768; 1,353,382 HF downloads).",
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
    "focusLabel": "nsfw_image_detection Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "nsfw_image_detection Live Walkthrough",
    "focusSummary": "Traces nsfw_image_detection across Isotropic Patch Vision Transformer (ViT) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
