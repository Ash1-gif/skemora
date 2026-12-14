import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Nanbeige/Nanbeige4.3-3B",
  "archKey": "nanbeige_nanbeige4_3_3b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "Nanbeige4.3-3B",
  "paperOrFamily": "Nanbeige - Sparse Mixture-of-Experts LLM",
  "summary": "Nanbeige4.3-3B (Nanbeige/Nanbeige4.3-3B) implements Sparse Mixture-of-Experts LLM via NanbeigeForCausalLM (22 layers, D=3072; 10,420 HF downloads).",
  "mechanisms": [
    "NanbeigeForCausalLM backbone (nanbeige)",
    "22 layers with D=3072, 48 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 22,
    "heads": 48,
    "kvHeads": 8,
    "intermediate": 10752,
    "vocab": 166144,
    "contextLength": 524288
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "524,288 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "22 layers / 48 heads (8 KV)",
        "detail": "D=3072 - NanbeigeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Nanbeige4.3-3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Nanbeige4.3-3B Live Walkthrough",
    "focusSummary": "Traces Nanbeige4.3-3B across Sparse Mixture-of-Experts LLM (22 layers, D=3072).",
    "stageNarrations": {}
  }
})
