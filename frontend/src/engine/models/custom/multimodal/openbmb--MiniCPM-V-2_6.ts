import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openbmb/MiniCPM-V-2_6",
  "archKey": "openbmb_minicpm_v_2_6_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "MiniCPM-V 2.6",
  "paperOrFamily": "openbmb - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "MiniCPM-V 2.6 (openbmb/MiniCPM-V-2_6) implements Spatial-Merger / Pixel-Unshuffle VLM via MiniCPMV (3 architectural stages, multi-stage latent tensor pipeline; 17,835 HF downloads).",
  "mechanisms": [
    "MiniCPMV backbone (minicpmv)",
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
        "detail": "MiniCPMV"
      }
    ],
    "rightCallouts": [
      {
        "title": "Spatial-Merger /",
        "detail": "MiniCPMV"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MiniCPM-V 2.6 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MiniCPM-V 2.6 Live Walkthrough",
    "focusSummary": "Traces MiniCPM-V 2.6 across Spatial-Merger / Pixel-Unshuffle VLM (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
