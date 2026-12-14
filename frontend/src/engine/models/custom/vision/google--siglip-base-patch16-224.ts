import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/siglip-base-patch16-224",
  "archKey": "google_siglip_base_patch16_224_arch",
  "family": "vision",
  "subfamilyId": "vision.siglip_naflex_pooler",
  "priority": "P1",
  "displayName": "siglip-base-patch16-224",
  "paperOrFamily": "google - SigLIP NaFlex & Attention-Pool Vision Encoder",
  "summary": "siglip-base-patch16-224 (google/siglip-base-patch16-224) implements SigLIP NaFlex & Attention-Pool Vision Encoder via SiglipModel (3 architectural stages, D=768; 793,950 HF downloads).",
  "mechanisms": [
    "SiglipModel backbone (siglip)",
    "3 architectural stages with D=768, 12 heads",
    "Subfamily family grammar: SigLIP NaFlex & Attention-Pool Vision Encoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 32000
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "SiglipModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "SigLIP NaFlex & / 12 heads",
        "detail": "D=768 - SiglipModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "siglip-base-patch16-224 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "siglip-base-patch16-224 Live Walkthrough",
    "focusSummary": "Traces siglip-base-patch16-224 across SigLIP NaFlex & Attention-Pool Vision Encoder (3 architectural stages, D=768).",
    "stageNarrations": {}
  }
})
