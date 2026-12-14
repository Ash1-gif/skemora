import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/Molmo-7B-D-0924",
  "archKey": "allenai_molmo_7b_d_0924_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P4",
  "displayName": "Molmo 7B-D",
  "paperOrFamily": "allenai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Molmo 7B-D (allenai/Molmo-7B-D-0924) implements Spatial-Merger / Pixel-Unshuffle VLM via MolmoForCausalLM (28 layers, D=3584; 14,424 HF downloads).",
  "mechanisms": [
    "MolmoForCausalLM backbone (molmo)",
    "28 layers with D=3584, 28 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 3584,
    "layers": 28,
    "heads": 28,
    "kvHeads": 4,
    "intermediate": 37888,
    "vocab": 152064,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 28 heads (4 KV)",
        "detail": "D=3584 - MolmoForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Molmo 7B-D Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Molmo 7B-D Live Walkthrough",
    "focusSummary": "Traces Molmo 7B-D across Spatial-Merger / Pixel-Unshuffle VLM (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
