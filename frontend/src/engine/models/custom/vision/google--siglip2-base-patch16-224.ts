import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/siglip2-base-patch16-224",
  "archKey": "google_siglip2_base_patch16_224_arch",
  "family": "vision",
  "subfamilyId": "vision.siglip_naflex_pooler",
  "priority": "P1",
  "displayName": "SigLIP 2 Base",
  "paperOrFamily": "google - SigLIP NaFlex & Attention-Pool Vision Encoder",
  "summary": "SigLIP 2 Base (google/siglip2-base-patch16-224) implements SigLIP NaFlex & Attention-Pool Vision Encoder via SigLIP NaFlex & Attention-Pool (3 architectural stages, multi-stage latent tensor pipeline; 1,458,524 HF downloads).",
  "mechanisms": [
    "SigLIP NaFlex & Attention-Pool backbone (siglip)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: SigLIP NaFlex & Attention-Pool Vision Encoder"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "vocab": 256000
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "SigLIP NaFlex & Attention-Pool"
      }
    ],
    "rightCallouts": [
      {
        "title": "SigLIP NaFlex &",
        "detail": "SigLIP NaFlex & Attention-Pool"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SigLIP 2 Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SigLIP 2 Base Live Walkthrough",
    "focusSummary": "Traces SigLIP 2 Base across SigLIP NaFlex & Attention-Pool Vision Encoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
