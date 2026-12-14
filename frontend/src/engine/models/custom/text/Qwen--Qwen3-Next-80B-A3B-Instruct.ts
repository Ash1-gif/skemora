import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-Next-80B-A3B-Instruct",
  "archKey": "qwen_qwen3_next_80b_a3b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_linear_attention",
  "priority": "P3",
  "displayName": "Qwen3 Next 80B-A3B",
  "paperOrFamily": "Qwen - Hybrid Linear Attention + Causal GQA",
  "summary": "Qwen3 Next 80B-A3B (Qwen/Qwen3-Next-80B-A3B-Instruct) implements Hybrid Linear Attention + Causal GQA via Qwen3NextForCausalLM (48 layers, D=2048; 121,339 HF downloads).",
  "mechanisms": [
    "Qwen3NextForCausalLM backbone (qwen3_next)",
    "48 layers with D=2048, 16 heads",
    "Subfamily family grammar: Hybrid Linear Attention + Causal GQA",
    "Mixture-of-Experts routing (10/512 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed",
    "attn.gated_deltanet"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 48,
    "heads": 16,
    "kvHeads": 2,
    "intermediate": 5120,
    "vocab": 151936,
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
        "title": "48 layers / 16 heads (2 KV)",
        "detail": "D=2048 - Qwen3NextForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3 Next 80B-A3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3 Next 80B-A3B Live Walkthrough",
    "focusSummary": "Traces Qwen3 Next 80B-A3B across Hybrid Linear Attention + Causal GQA (48 layers, D=2048).",
    "stageNarrations": {}
  }
})
