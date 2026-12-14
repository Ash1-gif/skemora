import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "moonshotai/Kimi-K2.6",
  "archKey": "moonshotai_kimi_k2_6_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "Kimi K2.6",
  "paperOrFamily": "moonshotai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Kimi K2.6 (moonshotai/Kimi-K2.6) implements Spatial-Merger / Pixel-Unshuffle VLM via KimiK25ForConditionalGeneration (61 layers, D=7168; 124,735 HF downloads).",
  "mechanisms": [
    "KimiK25ForConditionalGeneration backbone (kimi_k25)",
    "61 layers with D=7168, 64 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (8/384 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 61,
    "heads": 64,
    "kvHeads": 64,
    "intermediate": 18432,
    "vocab": 163840,
    "contextLength": 262144,
    "experts": 384,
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
        "title": "61 layers / 64 heads (64 KV)",
        "detail": "D=7168 - KimiK25ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Kimi K2.6 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Kimi K2.6 Live Walkthrough",
    "focusSummary": "Traces Kimi K2.6 across Spatial-Merger / Pixel-Unshuffle VLM (61 layers, D=7168).",
    "stageNarrations": {}
  }
})
