import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Aleph-Alpha/Kolibri-1",
  "archKey": "aleph_alpha_kolibri_1_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "Kolibri-1 78B",
  "paperOrFamily": "Aleph-Alpha - Sparse Mixture-of-Experts LLM",
  "summary": "Kolibri-1 78B (Aleph-Alpha/Kolibri-1) implements Sparse Mixture-of-Experts LLM via Kolibri1ForCausalLM (50 layers, D=2560; 10,284 HF downloads).",
  "mechanisms": [
    "Kolibri1ForCausalLM backbone (kolibri1)",
    "50 layers with D=2560, 48 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (6/384 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 50,
    "heads": 48,
    "kvHeads": 4,
    "vocab": 128000,
    "contextLength": 262144,
    "experts": 384,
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
        "title": "50 layers / 48 heads (4 KV)",
        "detail": "D=2560 - Kolibri1ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Kolibri-1 78B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Kolibri-1 78B Live Walkthrough",
    "focusSummary": "Traces Kolibri-1 78B across Sparse Mixture-of-Experts LLM (50 layers, D=2560).",
    "stageNarrations": {}
  }
})
