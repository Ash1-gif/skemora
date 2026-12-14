import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "poolside/Laguna-S-2.1",
  "archKey": "poolside_laguna_s_2_1_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Laguna S 2.1",
  "paperOrFamily": "poolside - Sparse Mixture-of-Experts LLM",
  "summary": "Laguna S 2.1 (poolside/Laguna-S-2.1) implements Sparse Mixture-of-Experts LLM via LagunaForCausalLM (48 layers, D=3072; 18,505 HF downloads).",
  "mechanisms": [
    "LagunaForCausalLM backbone (laguna)",
    "48 layers with D=3072, 48 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (10/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 48,
    "heads": 48,
    "kvHeads": 8,
    "intermediate": 12288,
    "vocab": 100352,
    "contextLength": 1048576,
    "experts": 256,
    "activeExperts": 10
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
        "title": "48 layers / 48 heads (8 KV)",
        "detail": "D=3072 - LagunaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Laguna S 2.1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Laguna S 2.1 Live Walkthrough",
    "focusSummary": "Traces Laguna S 2.1 across Sparse Mixture-of-Experts LLM (48 layers, D=3072).",
    "stageNarrations": {}
  }
})
