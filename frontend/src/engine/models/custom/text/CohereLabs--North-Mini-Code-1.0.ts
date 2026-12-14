import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "CohereLabs/North-Mini-Code-1.0",
  "archKey": "coherelabs_north_mini_code_1_0_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "North Mini Code 30B-A3B",
  "paperOrFamily": "CohereLabs - Sparse Mixture-of-Experts LLM",
  "summary": "North Mini Code 30B-A3B (CohereLabs/North-Mini-Code-1.0) implements Sparse Mixture-of-Experts LLM via Cohere2MoeForCausalLM (49 layers, D=2048; 8,168 HF downloads).",
  "mechanisms": [
    "Cohere2MoeForCausalLM backbone (cohere2_moe)",
    "49 layers with D=2048, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 49,
    "heads": 32,
    "kvHeads": 4,
    "intermediate": 768,
    "vocab": 262144,
    "contextLength": 500000,
    "experts": 128,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "500,000 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "49 layers / 32 heads (4 KV)",
        "detail": "D=2048 - Cohere2MoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "North Mini Code 30B-A3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "North Mini Code 30B-A3B Live Walkthrough",
    "focusSummary": "Traces North Mini Code 30B-A3B across Sparse Mixture-of-Experts LLM (49 layers, D=2048).",
    "stageNarrations": {}
  }
})
