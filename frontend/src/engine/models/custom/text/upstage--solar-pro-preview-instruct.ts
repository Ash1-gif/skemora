import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "upstage/solar-pro-preview-instruct",
  "archKey": "upstage_solar_pro_preview_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "Solar Pro",
  "paperOrFamily": "upstage - Sparse Mixture-of-Experts LLM",
  "summary": "Solar Pro (upstage/solar-pro-preview-instruct) implements Sparse Mixture-of-Experts LLM via SolarForCausalLM (64 layers, D=5120; 4,427 HF downloads).",
  "mechanisms": [
    "SolarForCausalLM backbone (solar)",
    "64 layers with D=5120, 40 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 64,
    "heads": 40,
    "kvHeads": 10,
    "intermediate": 17920,
    "vocab": 32128,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "64 layers / 40 heads (10 KV)",
        "detail": "D=5120 - SolarForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Solar Pro Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Solar Pro Live Walkthrough",
    "focusSummary": "Traces Solar Pro across Sparse Mixture-of-Experts LLM (64 layers, D=5120).",
    "stageNarrations": {}
  }
})
