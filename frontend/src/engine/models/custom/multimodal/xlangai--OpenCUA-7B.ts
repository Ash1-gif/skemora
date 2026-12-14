import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "xlangai/OpenCUA-7B",
  "archKey": "xlangai_opencua_7b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P4",
  "displayName": "OpenCUA-7B",
  "paperOrFamily": "xlangai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "OpenCUA-7B (xlangai/OpenCUA-7B) implements Spatial-Merger / Pixel-Unshuffle VLM via OpenCUAForConditionalGeneration (28 layers, D=3584; 13,141 HF downloads).",
  "mechanisms": [
    "OpenCUAForConditionalGeneration backbone (opencua)",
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
    "intermediate": 18944,
    "vocab": 152064,
    "contextLength": 128000
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "128,000 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 28 heads (4 KV)",
        "detail": "D=3584 - OpenCUAForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OpenCUA-7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OpenCUA-7B Live Walkthrough",
    "focusSummary": "Traces OpenCUA-7B across Spatial-Merger / Pixel-Unshuffle VLM (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
