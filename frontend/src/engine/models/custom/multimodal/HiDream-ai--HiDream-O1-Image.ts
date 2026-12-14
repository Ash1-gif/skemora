import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HiDream-ai/HiDream-O1-Image",
  "archKey": "hidream_ai_hidream_o1_image_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "HiDream-O1-Image",
  "paperOrFamily": "HiDream-ai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "HiDream-O1-Image (HiDream-ai/HiDream-O1-Image) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen3VLForConditionalGeneration (36 layers, D=4096; 47,411 HF downloads).",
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
    "focusLabel": "HiDream-O1-Image Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "HiDream-O1-Image Live Walkthrough",
    "focusSummary": "Traces HiDream-O1-Image across Spatial-Merger / Pixel-Unshuffle VLM (36 layers, D=4096).",
    "stageNarrations": {}
  }
})
