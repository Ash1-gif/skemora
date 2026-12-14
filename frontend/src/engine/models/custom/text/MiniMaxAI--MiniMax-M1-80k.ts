import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "MiniMaxAI/MiniMax-M1-80k",
  "archKey": "minimaxai_minimax_m1_80k_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_linear_attention",
  "priority": "P4",
  "displayName": "MiniMax-M1-80k",
  "paperOrFamily": "MiniMaxAI - Hybrid Linear Attention + Causal GQA",
  "summary": "MiniMax-M1-80k (MiniMaxAI/MiniMax-M1-80k) implements Hybrid Linear Attention + Causal GQA via MiniMaxM1ForCausalLM (80 layers, D=6144; 2,144 HF downloads).",
  "mechanisms": [
    "MiniMaxM1ForCausalLM backbone (minimax_m1)",
    "80 layers with D=6144, 64 heads",
    "Subfamily family grammar: Hybrid Linear Attention + Causal GQA",
    "Mixture-of-Experts routing (2/32 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed",
    "attn.gated_deltanet"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 80,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 9216,
    "vocab": 200064,
    "contextLength": 10240000,
    "experts": 32,
    "activeExperts": 2
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "10,240,000 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "80 layers / 64 heads (8 KV)",
        "detail": "D=6144 - MiniMaxM1ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MiniMax-M1-80k Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MiniMax-M1-80k Live Walkthrough",
    "focusSummary": "Traces MiniMax-M1-80k across Hybrid Linear Attention + Causal GQA (80 layers, D=6144).",
    "stageNarrations": {}
  }
})
