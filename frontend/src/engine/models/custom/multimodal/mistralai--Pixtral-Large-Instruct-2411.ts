import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Pixtral-Large-Instruct-2411",
  "archKey": "mistralai_pixtral_large_instruct_2411_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P5",
  "displayName": "Pixtral Large 124B",
  "paperOrFamily": "mistralai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Pixtral Large 124B (mistralai/Pixtral-Large-Instruct-2411) implements Spatial-Merger / Pixel-Unshuffle VLM via Spatial-Merger / Pixel-Unshuffle (3 architectural stages, multi-stage latent tensor pipeline; 141 HF downloads).",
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
    "focusLabel": "Pixtral Large 124B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Pixtral Large 124B Live Walkthrough",
    "focusSummary": "Traces Pixtral Large 124B across Spatial-Merger / Pixel-Unshuffle VLM (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
