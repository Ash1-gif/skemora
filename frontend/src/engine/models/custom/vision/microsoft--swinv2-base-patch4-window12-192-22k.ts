import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/swinv2-base-patch4-window12-192-22k",
  "archKey": "microsoft_swinv2_base_patch4_window12_192_22k_arch",
  "family": "vision",
  "subfamilyId": "vision.hierarchical_transformer",
  "priority": "P4",
  "displayName": "Swin Transformer V2",
  "paperOrFamily": "microsoft - Hierarchical Spatial Pyramid Vision Transformer",
  "summary": "Swin Transformer V2 (microsoft/swinv2-base-patch4-window12-192-22k) implements Hierarchical Spatial Pyramid Vision Transformer via Swinv2ForImageClassification (4 layers, D=768; 7,687 HF downloads).",
  "mechanisms": [
    "Swinv2ForImageClassification backbone (swinv2)",
    "4 layers with D=768, 4 heads",
    "Subfamily family grammar: Hierarchical Spatial Pyramid Vision Transformer"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 4,
    "heads": 4,
    "resolution": "192x192"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "192x192"
      }
    ],
    "rightCallouts": [
      {
        "title": "4 layers / 4 heads",
        "detail": "D=768 - Swinv2ForImageClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Swin Transformer V2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Swin Transformer V2 Live Walkthrough",
    "focusSummary": "Traces Swin Transformer V2 across Hierarchical Spatial Pyramid Vision Transformer (4 layers, D=768).",
    "stageNarrations": {}
  }
})
