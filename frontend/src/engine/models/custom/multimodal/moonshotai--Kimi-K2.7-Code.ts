import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "moonshotai/Kimi-K2.7-Code",
  "archKey": "moonshotai_kimi_k2_7_code_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "Kimi K2.7 Code",
  "paperOrFamily": "moonshotai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Kimi K2.7 Code (moonshotai/Kimi-K2.7-Code) implements Spatial-Merger / Pixel-Unshuffle VLM via KimiK25ForConditionalGeneration (61 layers, D=7168; 114,157 HF downloads).",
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
    "focusLabel": "Kimi K2.7 Code Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Kimi K2.7 Code Live Walkthrough",
    "focusSummary": "Traces Kimi K2.7 Code across Spatial-Merger / Pixel-Unshuffle VLM (61 layers, D=7168).",
    "stageNarrations": {}
  }
})
