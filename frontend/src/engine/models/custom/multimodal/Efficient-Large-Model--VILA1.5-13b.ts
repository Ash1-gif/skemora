import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Efficient-Large-Model/VILA1.5-13b",
  "archKey": "efficient_large_model_vila1_5_13b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P5",
  "displayName": "VILA",
  "paperOrFamily": "Efficient-Large-Model - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "VILA (Efficient-Large-Model/VILA1.5-13b) implements Spatial-Merger / Pixel-Unshuffle VLM via LlavaLlamaModel (3 architectural stages, D=5120; 109 HF downloads).",
  "mechanisms": [
    "LlavaLlamaModel backbone (llava_llama)",
    "3 architectural stages with D=5120",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 5120
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "LlavaLlamaModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "Spatial-Merger /",
        "detail": "D=5120 - LlavaLlamaModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "VILA Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "VILA Live Walkthrough",
    "focusSummary": "Traces VILA across Spatial-Merger / Pixel-Unshuffle VLM (3 architectural stages, D=5120).",
    "stageNarrations": {}
  }
})
