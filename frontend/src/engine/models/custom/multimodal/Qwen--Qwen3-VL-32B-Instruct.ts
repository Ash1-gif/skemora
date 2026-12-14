import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-VL-32B-Instruct",
  "archKey": "qwen_qwen3_vl_32b_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "Qwen3-VL 32B Instruct",
  "paperOrFamily": "Qwen - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Qwen3-VL 32B Instruct (Qwen/Qwen3-VL-32B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen3VLForConditionalGeneration (64 layers, D=5120; 145,127 HF downloads).",
  "mechanisms": [
    "Qwen3VLForConditionalGeneration backbone (qwen3_vl)",
    "64 layers with D=5120, 64 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 64,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 25600,
    "vocab": 151936,
    "contextLength": 262144
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "64 layers / 64 heads (8 KV)",
        "detail": "D=5120 - Qwen3VLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3-VL 32B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-VL 32B Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen3-VL 32B Instruct across Spatial-Merger / Pixel-Unshuffle VLM (64 layers, D=5120).",
    "stageNarrations": {}
  }
})
