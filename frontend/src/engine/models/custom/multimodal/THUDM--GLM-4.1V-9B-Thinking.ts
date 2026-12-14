import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "THUDM/GLM-4.1V-9B-Thinking",
  "archKey": "thudm_glm_4_1v_9b_thinking_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "GLM-4.1V-9B-Thinking",
  "paperOrFamily": "THUDM - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "GLM-4.1V-9B-Thinking (THUDM/GLM-4.1V-9B-Thinking) implements Spatial-Merger / Pixel-Unshuffle VLM via Glm4vForConditionalGeneration (40 layers, D=4096; 34,097 HF downloads).",
  "mechanisms": [
    "Glm4vForConditionalGeneration backbone (glm4v)",
    "40 layers with D=4096, 32 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 40,
    "heads": 32,
    "kvHeads": 2,
    "intermediate": 13696,
    "vocab": 151552,
    "contextLength": 65536,
    "resolution": "336x336"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "336x336"
      }
    ],
    "rightCallouts": [
      {
        "title": "40 layers / 32 heads (2 KV)",
        "detail": "D=4096 - Glm4vForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GLM-4.1V-9B-Thinking Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GLM-4.1V-9B-Thinking Live Walkthrough",
    "focusSummary": "Traces GLM-4.1V-9B-Thinking across Spatial-Merger / Pixel-Unshuffle VLM (40 layers, D=4096).",
    "stageNarrations": {}
  }
})
