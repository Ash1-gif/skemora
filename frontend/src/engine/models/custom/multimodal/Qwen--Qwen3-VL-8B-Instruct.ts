import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-VL-8B-Instruct",
  "archKey": "qwen_qwen3_vl_8b_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P1",
  "displayName": "Qwen3-VL 8B Instruct",
  "paperOrFamily": "Qwen - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Qwen3-VL 8B Instruct (Qwen/Qwen3-VL-8B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen3VLForConditionalGeneration (36 layers, D=4096; 3,084,933 HF downloads).",
  "mechanisms": [
    "Qwen3VLForConditionalGeneration backbone (qwen3_vl)",
    "36 layers with D=4096, 32 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 36,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 12288,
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
        "title": "36 layers / 32 heads (8 KV)",
        "detail": "D=4096 - Qwen3VLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3-VL 8B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-VL 8B Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen3-VL 8B Instruct across Spatial-Merger / Pixel-Unshuffle VLM (36 layers, D=4096).",
    "stageNarrations": {}
  }
})
