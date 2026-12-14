import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "upstage/Solar-Open2-250B",
  "archKey": "upstage_solar_open2_250b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Solar Open 2",
  "paperOrFamily": "upstage - Sparse Mixture-of-Experts LLM",
  "summary": "Solar Open 2 (upstage/Solar-Open2-250B) implements Sparse Mixture-of-Experts LLM via SolarOpen2ForCausalLM (48 layers, D=4096; 40,623 HF downloads).",
  "mechanisms": [
    "SolarOpen2ForCausalLM backbone (solar_open2)",
    "48 layers with D=4096, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/320 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 48,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 10240,
    "vocab": 196608,
    "contextLength": 1048576,
    "experts": 320,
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
        "title": "48 layers / 64 heads (8 KV)",
        "detail": "D=4096 - SolarOpen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Solar Open 2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Solar Open 2 Live Walkthrough",
    "focusSummary": "Traces Solar Open 2 across Sparse Mixture-of-Experts LLM (48 layers, D=4096).",
    "stageNarrations": {}
  }
})
