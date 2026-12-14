import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "thinkingmachines/Inkling",
  "archKey": "thinkingmachines_inkling_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "P2 (Gallery)",
  "paperOrFamily": "thinkingmachines - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "P2 (Gallery) (thinkingmachines/Inkling) implements Spatial-Merger / Pixel-Unshuffle VLM via InklingForConditionalGeneration (66 layers, D=6144; 128,422 HF downloads).",
  "mechanisms": [
    "InklingForConditionalGeneration backbone (inkling_mm_model)",
    "66 layers with D=6144, 64 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (6/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 66,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 3072,
    "vocab": 201024,
    "contextLength": 1048576,
    "experts": 256,
    "activeExperts": 6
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
        "title": "66 layers / 64 heads (8 KV)",
        "detail": "D=6144 - InklingForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "P2 (Gallery) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "P2 (Gallery) Live Walkthrough",
    "focusSummary": "Traces P2 (Gallery) across Spatial-Merger / Pixel-Unshuffle VLM (66 layers, D=6144).",
    "stageNarrations": {}
  }
})
