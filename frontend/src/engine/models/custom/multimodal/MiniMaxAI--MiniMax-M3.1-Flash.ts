import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "MiniMaxAI/MiniMax-M3.1-Flash",
  "archKey": "minimaxai_minimax_m3_1_flash_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "MiniMax M3.1-Flash 428B",
  "paperOrFamily": "MiniMaxAI - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "MiniMax M3.1-Flash 428B (MiniMaxAI/MiniMax-M3.1-Flash) implements Spatial-Merger / Pixel-Unshuffle VLM via MiniMaxM3SparseForConditionalGeneration (60 layers, D=6144; 135,784 HF downloads).",
  "mechanisms": [
    "MiniMaxM3SparseForConditionalGeneration backbone (minimax_m3_vl)",
    "60 layers with D=6144, 64 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (4/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 60,
    "heads": 64,
    "kvHeads": 4,
    "intermediate": 3072,
    "vocab": 200064,
    "contextLength": 1048576,
    "experts": 128,
    "activeExperts": 4,
    "resolution": "672x672"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "672x672"
      }
    ],
    "rightCallouts": [
      {
        "title": "60 layers / 64 heads (4 KV)",
        "detail": "D=6144 - MiniMaxM3SparseForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MiniMax M3.1-Flash 428B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MiniMax M3.1-Flash 428B Live Walkthrough",
    "focusSummary": "Traces MiniMax M3.1-Flash 428B across Spatial-Merger / Pixel-Unshuffle VLM (60 layers, D=6144).",
    "stageNarrations": {}
  }
})
