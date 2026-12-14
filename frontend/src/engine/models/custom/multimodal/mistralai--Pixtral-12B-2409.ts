import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Pixtral-12B-2409",
  "archKey": "mistralai_pixtral_12b_2409_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P4",
  "displayName": "Pixtral 12B",
  "paperOrFamily": "mistralai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Pixtral 12B (mistralai/Pixtral-12B-2409) implements Spatial-Merger / Pixel-Unshuffle VLM via Spatial-Merger / Pixel-Unshuffle (3 architectural stages, multi-stage latent tensor pipeline; 9,481 HF downloads).",
  "mechanisms": [
    "Spatial-Merger / Pixel-Unshuffle backbone (spatial_merger_vlm)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Spatial-Merger / Pixel-Unshuffle"
      }
    ],
    "rightCallouts": [
      {
        "title": "Spatial-Merger /",
        "detail": "Spatial-Merger /"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Pixtral 12B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Pixtral 12B Live Walkthrough",
    "focusSummary": "Traces Pixtral 12B across Spatial-Merger / Pixel-Unshuffle VLM (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
