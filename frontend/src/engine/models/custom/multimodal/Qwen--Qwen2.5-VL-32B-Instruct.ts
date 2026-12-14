import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2.5-VL-32B-Instruct",
  "archKey": "qwen_qwen2_5_vl_32b_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "Qwen2.5-VL-32B-Instruct",
  "paperOrFamily": "Qwen - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Qwen2.5-VL-32B-Instruct (Qwen/Qwen2.5-VL-32B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (64 layers, D=5120; 46,221 HF downloads).",
  "mechanisms": [
    "Qwen2_5_VLForConditionalGeneration backbone (qwen2_5_vl)",
    "64 layers with D=5120, 40 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 64,
    "heads": 40,
    "kvHeads": 8,
    "intermediate": 27648,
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
        "title": "64 layers / 40 heads (8 KV)",
        "detail": "D=5120 - Qwen2_5_VLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen2.5-VL-32B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2.5-VL-32B-Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen2.5-VL-32B-Instruct across Spatial-Merger / Pixel-Unshuffle VLM (64 layers, D=5120).",
    "stageNarrations": {}
  }
})
