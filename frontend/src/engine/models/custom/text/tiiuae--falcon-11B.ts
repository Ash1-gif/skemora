import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tiiuae/falcon-11B",
  "archKey": "tiiuae_falcon_11b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P4",
  "displayName": "Falcon 2 11B",
  "paperOrFamily": "tiiuae - Causal Parallel-Block LLM",
  "summary": "Falcon 2 11B (tiiuae/falcon-11B) implements Causal Parallel-Block LLM via FalconForCausalLM (60 layers, D=4096; 5,737 HF downloads).",
  "mechanisms": [
    "FalconForCausalLM backbone (falcon)",
    "60 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 60,
    "heads": 32,
    "kvHeads": 8,
    "vocab": 65024,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "60 layers / 32 heads (8 KV)",
        "detail": "D=4096 - FalconForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Falcon 2 11B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Falcon 2 11B Live Walkthrough",
    "focusSummary": "Traces Falcon 2 11B across Causal Parallel-Block LLM (60 layers, D=4096).",
    "stageNarrations": {}
  }
})
