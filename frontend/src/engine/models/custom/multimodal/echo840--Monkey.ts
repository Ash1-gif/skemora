import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "echo840/Monkey",
  "archKey": "echo840_monkey_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P5",
  "displayName": "Monkey",
  "paperOrFamily": "echo840 - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Monkey (echo840/Monkey) implements Spatial-Merger / Pixel-Unshuffle VLM via MonkeyLMHeadModel (32 layers, D=4096; 51 HF downloads).",
  "mechanisms": [
    "MonkeyLMHeadModel backbone (monkey)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "intermediate": 22016,
    "vocab": 151936,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads",
        "detail": "D=4096 - MonkeyLMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Monkey Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Monkey Live Walkthrough",
    "focusSummary": "Traces Monkey across Spatial-Merger / Pixel-Unshuffle VLM (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
