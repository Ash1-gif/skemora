import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "PrimeIntellect/INTELLECT-3",
  "archKey": "primeintellect_intellect_3_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P5",
  "displayName": "P1 (Shared Key)",
  "paperOrFamily": "PrimeIntellect - Sparse Mixture-of-Experts LLM",
  "summary": "P1 (Shared Key) (PrimeIntellect/INTELLECT-3) implements Sparse Mixture-of-Experts LLM via Glm4MoeForCausalLM (46 layers, D=4096; 762 HF downloads).",
  "mechanisms": [
    "Glm4MoeForCausalLM backbone (glm4_moe)",
    "46 layers with D=4096, 96 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 46,
    "heads": 96,
    "kvHeads": 8,
    "intermediate": 10944,
    "vocab": 151552,
    "contextLength": 131072,
    "experts": 128,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "46 layers / 96 heads (8 KV)",
        "detail": "D=4096 - Glm4MoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "P1 (Shared Key) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "P1 (Shared Key) Live Walkthrough",
    "focusSummary": "Traces P1 (Shared Key) across Sparse Mixture-of-Experts LLM (46 layers, D=4096).",
    "stageNarrations": {}
  }
})
