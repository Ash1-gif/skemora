import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2-VL-2B-Instruct",
  "archKey": "qwen_qwen2_vl_2b_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P1",
  "displayName": "Qwen2-VL-2B-Instruct",
  "paperOrFamily": "Qwen - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Qwen2-VL-2B-Instruct (Qwen/Qwen2-VL-2B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2VLForConditionalGeneration (28 layers, D=1536; 912,202 HF downloads).",
  "mechanisms": [
    "Qwen2VLForConditionalGeneration backbone (qwen2_vl)",
    "28 layers with D=1536, 12 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 1536,
    "layers": 28,
    "heads": 12,
    "kvHeads": 2,
    "intermediate": 8960,
    "vocab": 151936,
    "contextLength": 32768
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "32,768 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 12 heads (2 KV)",
        "detail": "D=1536 - Qwen2VLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen2-VL-2B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2-VL-2B-Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen2-VL-2B-Instruct across Spatial-Merger / Pixel-Unshuffle VLM (28 layers, D=1536).",
    "stageNarrations": {}
  }
})
