import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "vikhyatk/moondream2",
  "archKey": "vikhyatk_moondream2_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P1",
  "displayName": "Moondream2",
  "paperOrFamily": "vikhyatk - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Moondream2 (vikhyatk/moondream2) implements Spatial-Merger / Pixel-Unshuffle VLM via HfMoondream (3 architectural stages, multi-stage latent tensor pipeline; 1,971,721 HF downloads).",
  "mechanisms": [
    "HfMoondream backbone (moondream1)",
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
        "detail": "HfMoondream"
      }
    ],
    "rightCallouts": [
      {
        "title": "Spatial-Merger /",
        "detail": "HfMoondream"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Moondream2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Moondream2 Live Walkthrough",
    "focusSummary": "Traces Moondream2 across Spatial-Merger / Pixel-Unshuffle VLM (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
