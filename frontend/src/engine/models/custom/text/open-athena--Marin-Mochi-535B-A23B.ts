import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "open-athena/Marin-Mochi-535B-A23B",
  "archKey": "open_athena_marin_mochi_535b_a23b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "Marin Mochi 535B-A23B",
  "paperOrFamily": "open-athena - Sparse Mixture-of-Experts LLM",
  "summary": "Marin Mochi 535B-A23B (open-athena/Marin-Mochi-535B-A23B) implements Sparse Mixture-of-Experts LLM via GrugMoeForCausalLM (48 layers, D=6144; 3,123 HF downloads).",
  "mechanisms": [
    "GrugMoeForCausalLM backbone (grug_moe)",
    "48 layers with D=6144, 48 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/384 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 48,
    "heads": 48,
    "kvHeads": 12,
    "vocab": 128256,
    "contextLength": 65536,
    "experts": 384,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "65,536 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "48 layers / 48 heads (12 KV)",
        "detail": "D=6144 - GrugMoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Marin Mochi 535B-A23B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Marin Mochi 535B-A23B Live Walkthrough",
    "focusSummary": "Traces Marin Mochi 535B-A23B across Sparse Mixture-of-Experts LLM (48 layers, D=6144).",
    "stageNarrations": {}
  }
})
