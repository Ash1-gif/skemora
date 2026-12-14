import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/Cosmos-Reason1-7B",
  "archKey": "nvidia_cosmos_reason1_7b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "NVIDIA Cosmos Reason1 7B",
  "paperOrFamily": "nvidia - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "NVIDIA Cosmos Reason1 7B (nvidia/Cosmos-Reason1-7B) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2_5_VLForConditionalGeneration (28 layers, D=3584; 14,993 HF downloads).",
  "mechanisms": [
    "Qwen2_5_VLForConditionalGeneration backbone (qwen2_5_vl)",
    "28 layers with D=3584, 28 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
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
        "detail": "D=3584 - Qwen2_5_VLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "NVIDIA Cosmos Reason1 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "NVIDIA Cosmos Reason1 7B Live Walkthrough",
    "focusSummary": "Traces NVIDIA Cosmos Reason1 7B across Spatial-Merger / Pixel-Unshuffle VLM (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
