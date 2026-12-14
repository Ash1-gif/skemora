import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-235B-A22B",
  "archKey": "qwen_qwen3_235b_a22b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P2",
  "displayName": "Qwen3 235B-A22B",
  "paperOrFamily": "Qwen - Sparse Mixture-of-Experts LLM",
  "summary": "Qwen3 235B-A22B (Qwen/Qwen3-235B-A22B) implements Sparse Mixture-of-Experts LLM via Qwen3MoeForCausalLM (94 layers, D=4096; 183,116 HF downloads).",
  "mechanisms": [
    "Qwen3MoeForCausalLM backbone (qwen3_moe)",
    "94 layers with D=4096, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 94,
    "heads": 64,
    "kvHeads": 4,
    "intermediate": 12288,
    "vocab": 151936,
    "contextLength": 40960,
    "experts": 128,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "40,960 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "94 layers / 64 heads (4 KV)",
        "detail": "D=4096 - Qwen3MoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3 235B-A22B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3 235B-A22B Live Walkthrough",
    "focusSummary": "Traces Qwen3 235B-A22B across Sparse Mixture-of-Experts LLM (94 layers, D=4096).",
    "stageNarrations": {}
  }
})
