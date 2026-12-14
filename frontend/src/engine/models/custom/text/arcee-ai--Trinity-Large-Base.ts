import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "arcee-ai/Trinity-Large-Base",
  "archKey": "arcee_ai_trinity_large_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "Arcee AI Trinity Large 400B",
  "paperOrFamily": "arcee-ai - Sparse Mixture-of-Experts LLM",
  "summary": "Arcee AI Trinity Large 400B (arcee-ai/Trinity-Large-Base) implements Sparse Mixture-of-Experts LLM via AfmoeForCausalLM (60 layers, D=3072; 2,067 HF downloads).",
  "mechanisms": [
    "AfmoeForCausalLM backbone (afmoe)",
    "60 layers with D=3072, 48 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (4/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 60,
    "heads": 48,
    "kvHeads": 8,
    "intermediate": 12288,
    "vocab": 200192,
    "contextLength": 262144,
    "experts": 256,
    "activeExperts": 4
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
        "title": "60 layers / 48 heads (8 KV)",
        "detail": "D=3072 - AfmoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Arcee AI Trinity Large 400B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Arcee AI Trinity Large 400B Live Walkthrough",
    "focusSummary": "Traces Arcee AI Trinity Large 400B across Sparse Mixture-of-Experts LLM (60 layers, D=3072).",
    "stageNarrations": {}
  }
})
