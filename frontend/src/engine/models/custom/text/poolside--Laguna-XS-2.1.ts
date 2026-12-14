import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "poolside/Laguna-XS-2.1",
  "archKey": "poolside_laguna_xs_2_1_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "Laguna XS 2.1",
  "paperOrFamily": "poolside - Sparse Mixture-of-Experts LLM",
  "summary": "Laguna XS 2.1 (poolside/Laguna-XS-2.1) implements Sparse Mixture-of-Experts LLM via LagunaForCausalLM (40 layers, D=2048; 14,378 HF downloads).",
  "mechanisms": [
    "LagunaForCausalLM backbone (laguna)",
    "40 layers with D=2048, 48 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 40,
    "heads": 48,
    "kvHeads": 8,
    "intermediate": 8192,
    "vocab": 100352,
    "contextLength": 262144,
    "experts": 256,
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
        "title": "40 layers / 48 heads (8 KV)",
        "detail": "D=2048 - LagunaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Laguna XS 2.1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Laguna XS 2.1 Live Walkthrough",
    "focusSummary": "Traces Laguna XS 2.1 across Sparse Mixture-of-Experts LLM (40 layers, D=2048).",
    "stageNarrations": {}
  }
})
