import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "JetBrains/Mellum2-12B-A2.5B-Thinking",
  "archKey": "jetbrains_mellum2_12b_a2_5b_thinking_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "JetBrains Mellum2 Thinking 12B-A2.5B",
  "paperOrFamily": "JetBrains - Sparse Mixture-of-Experts LLM",
  "summary": "JetBrains Mellum2 Thinking 12B-A2.5B (JetBrains/Mellum2-12B-A2.5B-Thinking) implements Sparse Mixture-of-Experts LLM via MellumForCausalLM (28 layers, D=2304; 3,550 HF downloads).",
  "mechanisms": [
    "MellumForCausalLM backbone (mellum)",
    "28 layers with D=2304, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/64 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2304,
    "layers": 28,
    "heads": 32,
    "kvHeads": 4,
    "intermediate": 7168,
    "vocab": 98304,
    "contextLength": 131072,
    "experts": 64,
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
        "title": "28 layers / 32 heads (4 KV)",
        "detail": "D=2304 - MellumForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "JetBrains Mellum2 Thinking 12B-A2.5B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "JetBrains Mellum2 Thinking 12B-A2.5B Live Walkthrough",
    "focusSummary": "Traces JetBrains Mellum2 Thinking 12B-A2.5B across Sparse Mixture-of-Experts LLM (28 layers, D=2304).",
    "stageNarrations": {}
  }
})
