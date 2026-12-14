import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2.5-VL-72B-Instruct",
  "archKey": "qwen_qwen2_5_vl_72b_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "Qwen2.5-VL 72B Instruct",
  "paperOrFamily": "Qwen - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Qwen2.5-VL 72B Instruct (Qwen/Qwen2.5-VL-72B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (80 layers, D=8192; 17,899 HF downloads).",
  "mechanisms": [
    "Qwen2_5_VLForConditionalGeneration backbone (qwen2_5_vl)",
    "80 layers with D=8192, 64 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 80,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 29568,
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
        "title": "80 layers / 64 heads (8 KV)",
        "detail": "D=8192 - Qwen2_5_VLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen2.5-VL 72B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2.5-VL 72B Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen2.5-VL 72B Instruct across Spatial-Merger / Pixel-Unshuffle VLM (80 layers, D=8192).",
    "stageNarrations": {}
  }
})
