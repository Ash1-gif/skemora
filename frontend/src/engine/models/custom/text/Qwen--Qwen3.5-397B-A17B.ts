import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3.5-397B-A17B",
  "archKey": "qwen_qwen3_5_397b_a17b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Qwen3.5 397B",
  "paperOrFamily": "Qwen - Sparse Mixture-of-Experts LLM",
  "summary": "Qwen3.5 397B (Qwen/Qwen3.5-397B-A17B) implements Sparse Mixture-of-Experts LLM via Qwen3_5MoeForConditionalGeneration (60 layers, D=4096; 118,211 HF downloads).",
  "mechanisms": [
    "Qwen3_5MoeForConditionalGeneration backbone (qwen3_5_moe)",
    "60 layers with D=4096, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (10/512 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 60,
    "heads": 32,
    "kvHeads": 2,
    "intermediate": 4304,
    "vocab": 248320,
    "contextLength": 262144,
    "experts": 512,
    "activeExperts": 10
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
        "title": "60 layers / 32 heads (2 KV)",
        "detail": "D=4096 - Qwen3_5MoeForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3.5 397B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3.5 397B Live Walkthrough",
    "focusSummary": "Traces Qwen3.5 397B across Sparse Mixture-of-Experts LLM (60 layers, D=4096).",
    "stageNarrations": {}
  }
})
