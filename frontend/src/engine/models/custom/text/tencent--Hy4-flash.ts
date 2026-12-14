import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tencent/Hy4-flash",
  "archKey": "tencent_hy4_flash_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Tencent Hy4-flash 220B-A12B",
  "paperOrFamily": "tencent - Sparse Mixture-of-Experts LLM",
  "summary": "Tencent Hy4-flash 220B-A12B (tencent/Hy4-flash) implements Sparse Mixture-of-Experts LLM via HYV4FlashForConditionalGeneration (42 layers, D=3072; 29,012 HF downloads).",
  "mechanisms": [
    "HYV4FlashForConditionalGeneration backbone (hy_v4_flash)",
    "42 layers with D=3072, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (16/512 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 42,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 13824,
    "vocab": 120832,
    "contextLength": 1048576,
    "experts": 512,
    "activeExperts": 16
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,048,576 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "42 layers / 32 heads (32 KV)",
        "detail": "D=3072 - HYV4FlashForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Tencent Hy4-flash 220B-A12B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Tencent Hy4-flash 220B-A12B Live Walkthrough",
    "focusSummary": "Traces Tencent Hy4-flash 220B-A12B across Sparse Mixture-of-Experts LLM (42 layers, D=3072).",
    "stageNarrations": {}
  }
})
