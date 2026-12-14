import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen4-35B-A3B",
  "archKey": "qwen_qwen4_35b_a3b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "Qwen4 35B-A3B",
  "paperOrFamily": "Qwen - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Qwen4 35B-A3B (Qwen/Qwen4-35B-A3B) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen4MoeForConditionalGeneration (40 layers, D=2048; 290,818 HF downloads).",
  "mechanisms": [
    "Qwen4MoeForConditionalGeneration backbone (qwen4_moe)",
    "40 layers with D=2048, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 40,
    "heads": 16,
    "kvHeads": 2,
    "intermediate": 4304,
    "vocab": 248320,
    "contextLength": 1048576,
    "experts": 256,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,048,576 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "40 layers / 16 heads (2 KV)",
        "detail": "D=2048 - Qwen4MoeForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen4 35B-A3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen4 35B-A3B Live Walkthrough",
    "focusSummary": "Traces Qwen4 35B-A3B across Spatial-Merger / Pixel-Unshuffle VLM (40 layers, D=2048).",
    "stageNarrations": {}
  }
})
