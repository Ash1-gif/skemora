import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "unsloth/Qwen3-30B-A3B-GGUF",
  "archKey": "unsloth_qwen3_30b_a3b_gguf_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P2",
  "displayName": "Qwen3-30B-A3B-GGUF",
  "paperOrFamily": "unsloth - Sparse Mixture-of-Experts LLM",
  "summary": "Qwen3-30B-A3B-GGUF (unsloth/Qwen3-30B-A3B-GGUF) implements Sparse Mixture-of-Experts LLM via Qwen3MoeForCausalLM (48 layers, D=2048; 205,402 HF downloads).",
  "mechanisms": [
    "Qwen3MoeForCausalLM backbone (qwen3_moe)",
    "48 layers with D=2048, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 48,
    "heads": 32,
    "kvHeads": 4,
    "intermediate": 6144,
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
        "title": "48 layers / 32 heads (4 KV)",
        "detail": "D=2048 - Qwen3MoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3-30B-A3B-GGUF Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-30B-A3B-GGUF Live Walkthrough",
    "focusSummary": "Traces Qwen3-30B-A3B-GGUF across Sparse Mixture-of-Experts LLM (48 layers, D=2048).",
    "stageNarrations": {}
  }
})
