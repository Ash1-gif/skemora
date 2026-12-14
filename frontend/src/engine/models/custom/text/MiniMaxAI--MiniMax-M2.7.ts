import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "MiniMaxAI/MiniMax-M2.7",
  "archKey": "minimaxai_minimax_m2_7_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "MiniMax M2.7 230B",
  "paperOrFamily": "MiniMaxAI - Sparse Mixture-of-Experts LLM",
  "summary": "MiniMax M2.7 230B (MiniMaxAI/MiniMax-M2.7) implements Sparse Mixture-of-Experts LLM via MiniMaxM2ForCausalLM (62 layers, D=3072; 119,614 HF downloads).",
  "mechanisms": [
    "MiniMaxM2ForCausalLM backbone (minimax_m2)",
    "62 layers with D=3072, 48 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 62,
    "heads": 48,
    "kvHeads": 8,
    "intermediate": 1536,
    "vocab": 200064,
    "contextLength": 204800,
    "experts": 256,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "204,800 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "62 layers / 48 heads (8 KV)",
        "detail": "D=3072 - MiniMaxM2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MiniMax M2.7 230B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MiniMax M2.7 230B Live Walkthrough",
    "focusSummary": "Traces MiniMax M2.7 230B across Sparse Mixture-of-Experts LLM (62 layers, D=3072).",
    "stageNarrations": {}
  }
})
