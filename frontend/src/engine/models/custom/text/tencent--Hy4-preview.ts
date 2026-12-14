import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tencent/Hy4-preview",
  "archKey": "tencent_hy4_preview_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "Tencent Hy4-preview 770B-A49B",
  "paperOrFamily": "tencent - Sparse Mixture-of-Experts LLM",
  "summary": "Tencent Hy4-preview 770B-A49B (tencent/Hy4-preview) implements Sparse Mixture-of-Experts LLM via HYV4ForCausalLM (78 layers, D=6144; 8,168 HF downloads).",
  "mechanisms": [
    "HYV4ForCausalLM backbone (hy_v4)",
    "78 layers with D=6144, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 78,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 18432,
    "vocab": 120832,
    "contextLength": 1048576,
    "experts": 256,
    "activeExperts": 8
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
        "title": "78 layers / 64 heads (8 KV)",
        "detail": "D=6144 - HYV4ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Tencent Hy4-preview 770B-A49B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Tencent Hy4-preview 770B-A49B Live Walkthrough",
    "focusSummary": "Traces Tencent Hy4-preview 770B-A49B across Sparse Mixture-of-Experts LLM (78 layers, D=6144).",
    "stageNarrations": {}
  }
})
