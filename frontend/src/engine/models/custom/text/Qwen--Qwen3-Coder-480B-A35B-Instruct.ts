import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-Coder-480B-A35B-Instruct",
  "archKey": "qwen_qwen3_coder_480b_a35b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Qwen3-Coder",
  "paperOrFamily": "Qwen - Sparse Mixture-of-Experts LLM",
  "summary": "Qwen3-Coder (Qwen/Qwen3-Coder-480B-A35B-Instruct) implements Sparse Mixture-of-Experts LLM via Qwen3MoeForCausalLM (62 layers, D=6144; 51,193 HF downloads).",
  "mechanisms": [
    "Qwen3MoeForCausalLM backbone (qwen3_moe)",
    "62 layers with D=6144, 96 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/160 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 62,
    "heads": 96,
    "kvHeads": 8,
    "intermediate": 8192,
    "vocab": 151936,
    "contextLength": 262144,
    "experts": 160,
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
        "title": "62 layers / 96 heads (8 KV)",
        "detail": "D=6144 - Qwen3MoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3-Coder Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-Coder Live Walkthrough",
    "focusSummary": "Traces Qwen3-Coder across Sparse Mixture-of-Experts LLM (62 layers, D=6144).",
    "stageNarrations": {}
  }
})
