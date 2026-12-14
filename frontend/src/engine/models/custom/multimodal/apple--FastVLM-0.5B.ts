import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "apple/FastVLM-0.5B",
  "archKey": "apple_fastvlm_0_5b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "Apple FastVLM-0.5B",
  "paperOrFamily": "apple - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Apple FastVLM-0.5B (apple/FastVLM-0.5B) implements Spatial-Merger / Pixel-Unshuffle VLM via LlavaQwen2ForCausalLM (24 layers, D=896; 23,526 HF downloads).",
  "mechanisms": [
    "LlavaQwen2ForCausalLM backbone (llava_qwen2)",
    "24 layers with D=896, 14 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 896,
    "layers": 24,
    "heads": 14,
    "kvHeads": 2,
    "intermediate": 4864,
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
        "title": "24 layers / 14 heads (2 KV)",
        "detail": "D=896 - LlavaQwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Apple FastVLM-0.5B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Apple FastVLM-0.5B Live Walkthrough",
    "focusSummary": "Traces Apple FastVLM-0.5B across Spatial-Merger / Pixel-Unshuffle VLM (24 layers, D=896).",
    "stageNarrations": {}
  }
})
