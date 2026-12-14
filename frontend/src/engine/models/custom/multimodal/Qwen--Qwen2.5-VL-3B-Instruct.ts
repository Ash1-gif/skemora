import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2.5-VL-3B-Instruct",
  "archKey": "qwen_qwen2_5_vl_3b_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P1",
  "displayName": "Qwen2.5-VL-3B-Instruct",
  "paperOrFamily": "Qwen - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Qwen2.5-VL-3B-Instruct (Qwen/Qwen2.5-VL-3B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (36 layers, D=2048; 1,943,754 HF downloads).",
  "mechanisms": [
    "Qwen2_5_VLForConditionalGeneration backbone (qwen2_5_vl)",
    "36 layers with D=2048, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 36,
    "heads": 16,
    "kvHeads": 2,
    "intermediate": 11008,
    "vocab": 151936,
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
        "title": "36 layers / 16 heads (2 KV)",
        "detail": "D=2048 - Qwen2_5_VLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen2.5-VL-3B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2.5-VL-3B-Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen2.5-VL-3B-Instruct across Spatial-Merger / Pixel-Unshuffle VLM (36 layers, D=2048).",
    "stageNarrations": {}
  }
})
