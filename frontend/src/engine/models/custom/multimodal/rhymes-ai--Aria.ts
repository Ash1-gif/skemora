import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "rhymes-ai/Aria",
  "archKey": "rhymes_ai_aria_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "Aria (MoE VLM)",
  "paperOrFamily": "rhymes-ai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Aria (MoE VLM) (rhymes-ai/Aria) implements Spatial-Merger / Pixel-Unshuffle VLM via AriaForConditionalGeneration (28 layers, D=2560; 19,921 HF downloads).",
  "mechanisms": [
    "AriaForConditionalGeneration backbone (aria)",
    "28 layers with D=2560, 20 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (6/64 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 28,
    "heads": 20,
    "kvHeads": 20,
    "intermediate": 1664,
    "vocab": 100352,
    "contextLength": 65536,
    "experts": 64,
    "activeExperts": 6,
    "resolution": "980x980"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "980x980"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 20 heads (20 KV)",
        "detail": "D=2560 - AriaForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Aria (MoE VLM) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Aria (MoE VLM) Live Walkthrough",
    "focusSummary": "Traces Aria (MoE VLM) across Spatial-Merger / Pixel-Unshuffle VLM (28 layers, D=2560).",
    "stageNarrations": {}
  }
})
