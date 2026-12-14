import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Zyphra/ZAYA1-8B",
  "archKey": "zyphra_zaya1_8b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "P2 (Gallery)",
  "paperOrFamily": "Zyphra - Sparse Mixture-of-Experts LLM",
  "summary": "P2 (Gallery) (Zyphra/ZAYA1-8B) implements Sparse Mixture-of-Experts LLM via ZayaForCausalLM (40 layers, D=2048; 4,809 HF downloads).",
  "mechanisms": [
    "ZayaForCausalLM backbone (zaya)",
    "40 layers with D=2048, 8 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (1/16 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 40,
    "heads": 8,
    "kvHeads": 2,
    "vocab": 262272,
    "contextLength": 131072,
    "experts": 16,
    "activeExperts": 1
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
        "title": "40 layers / 8 heads (2 KV)",
        "detail": "D=2048 - ZayaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "P2 (Gallery) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "P2 (Gallery) Live Walkthrough",
    "focusSummary": "Traces P2 (Gallery) across Sparse Mixture-of-Experts LLM (40 layers, D=2048).",
    "stageNarrations": {}
  }
})
