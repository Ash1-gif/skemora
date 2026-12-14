import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "RecursiveSI/flint",
  "archKey": "recursivesi_flint_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Recursive Flint 40B-A2.5B",
  "paperOrFamily": "RecursiveSI - Sparse Mixture-of-Experts LLM",
  "summary": "Recursive Flint 40B-A2.5B (RecursiveSI/flint) implements Sparse Mixture-of-Experts LLM via FlintForCausalLM (49 layers, D=2048; 29,049 HF downloads).",
  "mechanisms": [
    "FlintForCausalLM backbone (flint)",
    "49 layers with D=2048, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (6/256 experts active)"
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
    "intermediate": 6144,
    "vocab": 150144,
    "contextLength": 262144,
    "experts": 256,
    "activeExperts": 6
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
        "title": "49 layers / 32 heads (4 KV)",
        "detail": "D=2048 - FlintForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Recursive Flint 40B-A2.5B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Recursive Flint 40B-A2.5B Live Walkthrough",
    "focusSummary": "Traces Recursive Flint 40B-A2.5B across Sparse Mixture-of-Experts LLM (49 layers, D=2048).",
    "stageNarrations": {}
  }
})
