import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/deit-base-distilled-patch16-224",
  "archKey": "facebook_deit_base_distilled_patch16_224_arch",
  "family": "vision",
  "subfamilyId": "vision.isotropic_vit",
  "priority": "P4",
  "displayName": "DeiT Base",
  "paperOrFamily": "facebook - Isotropic Patch Vision Transformer (ViT)",
  "summary": "DeiT Base (facebook/deit-base-distilled-patch16-224) implements Isotropic Patch Vision Transformer (ViT) via DeiTForImageClassificationWithTeacher (12 layers, D=768; 3,980 HF downloads).",
  "mechanisms": [
    "DeiTForImageClassificationWithTeacher backbone (deit)",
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
        "detail": "D=768 - DeiTForImageClassificationWithTeacher"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeiT Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeiT Base Live Walkthrough",
    "focusSummary": "Traces DeiT Base across Isotropic Patch Vision Transformer (ViT) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
