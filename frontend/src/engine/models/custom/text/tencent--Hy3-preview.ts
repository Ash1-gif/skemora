import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tencent/Hy3-preview",
  "archKey": "tencent_hy3_preview_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P2",
  "displayName": "Tencent Hy3-preview 295B-A21B",
  "paperOrFamily": "tencent - Sparse Mixture-of-Experts LLM",
  "summary": "Tencent Hy3-preview 295B-A21B (tencent/Hy3-preview) implements Sparse Mixture-of-Experts LLM via HYV3ForCausalLM (80 layers, D=4096; 161,938 HF downloads).",
  "mechanisms": [
    "HYV3ForCausalLM backbone (hy_v3)",
    "80 layers with D=4096, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/192 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "norm.qk_norm",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 80,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 13312,
    "vocab": 120832,
    "contextLength": 262144,
    "experts": 192,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "80 layers / 64 heads (8 KV)",
        "detail": "D=4096 - HYV3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Tencent Hy3-preview 295B-A21B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Tencent Hy3-preview 295B-A21B Live Walkthrough",
    "focusSummary": "Traces Tencent Hy3-preview 295B-A21B across Sparse Mixture-of-Experts LLM (80 layers, D=4096).",
    "stageNarrations": {}
  }
})
