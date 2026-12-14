import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-VL-235B-A22B-Instruct",
  "archKey": "qwen_qwen3_vl_235b_a22b_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "Qwen3-VL-235B-A22B-Instruct",
  "paperOrFamily": "Qwen - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Qwen3-VL-235B-A22B-Instruct (Qwen/Qwen3-VL-235B-A22B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen3VLMoeForConditionalGeneration (94 layers, D=4096; 186,603 HF downloads).",
  "mechanisms": [
    "Qwen3VLMoeForConditionalGeneration backbone (qwen3_vl_moe)",
    "94 layers with D=4096, 64 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (8/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 94,
    "heads": 64,
    "kvHeads": 4,
    "intermediate": 12288,
    "vocab": 151936,
    "contextLength": 262144,
    "experts": 128,
    "activeExperts": 8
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
        "title": "94 layers / 64 heads (4 KV)",
        "detail": "D=4096 - Qwen3VLMoeForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3-VL-235B-A22B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-VL-235B-A22B-Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen3-VL-235B-A22B-Instruct across Spatial-Merger / Pixel-Unshuffle VLM (94 layers, D=4096).",
    "stageNarrations": {}
  }
})
