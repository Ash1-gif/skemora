import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Amazon-FMR/Ergo",
  "archKey": "amazon_fmr_ergo_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Amazon Ergo 1.1T-A55B",
  "paperOrFamily": "Amazon-FMR - Sparse Mixture-of-Experts LLM",
  "summary": "Amazon Ergo 1.1T-A55B (Amazon-FMR/Ergo) implements Sparse Mixture-of-Experts LLM via ErgoForCausalLM (64 layers, D=8192; 51,784 HF downloads).",
  "mechanisms": [
    "ErgoForCausalLM backbone (ergo)",
    "64 layers with D=8192, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 64,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 4096,
    "vocab": 262144,
    "contextLength": 1048576,
    "experts": 256,
    "activeExperts": 8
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
        "title": "64 layers / 64 heads (8 KV)",
        "detail": "D=8192 - ErgoForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Amazon Ergo 1.1T-A55B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Amazon Ergo 1.1T-A55B Live Walkthrough",
    "focusSummary": "Traces Amazon Ergo 1.1T-A55B across Sparse Mixture-of-Experts LLM (64 layers, D=8192).",
    "stageNarrations": {}
  }
})
