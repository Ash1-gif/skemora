import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "moonshotai/Kimi-VL-A3B-Instruct",
  "archKey": "moonshotai_kimi_vl_a3b_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "Kimi-VL-A3B",
  "paperOrFamily": "moonshotai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Kimi-VL-A3B (moonshotai/Kimi-VL-A3B-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via KimiVLForConditionalGeneration (27 layers, D=2048; 29,274 HF downloads).",
  "mechanisms": [
    "KimiVLForConditionalGeneration backbone (kimi_vl)",
    "27 layers with D=2048, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (6/64 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 27,
    "heads": 16,
    "kvHeads": 16,
    "intermediate": 11264,
    "vocab": 163840,
    "contextLength": 131072,
    "experts": 64,
    "activeExperts": 6
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "27 layers / 16 heads (16 KV)",
        "detail": "D=2048 - KimiVLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Kimi-VL-A3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Kimi-VL-A3B Live Walkthrough",
    "focusSummary": "Traces Kimi-VL-A3B across Spatial-Merger / Pixel-Unshuffle VLM (27 layers, D=2048).",
    "stageNarrations": {}
  }
})
