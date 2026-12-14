import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tiiuae/falcon-40b",
  "archKey": "tiiuae_falcon_40b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P4",
  "displayName": "falcon-40b",
  "paperOrFamily": "tiiuae - Causal Parallel-Block LLM",
  "summary": "falcon-40b (tiiuae/falcon-40b) implements Causal Parallel-Block LLM via FalconForCausalLM (60 layers, D=8192; 13,769 HF downloads).",
  "mechanisms": [
    "FalconForCausalLM backbone (falcon)",
    "60 layers with D=8192, 128 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 60,
    "heads": 128,
    "kvHeads": 8,
    "vocab": 65024
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "FalconForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "60 layers / 128 heads (8 KV)",
        "detail": "D=8192 - FalconForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "falcon-40b Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "falcon-40b Live Walkthrough",
    "focusSummary": "Traces falcon-40b across Causal Parallel-Block LLM (60 layers, D=8192).",
    "stageNarrations": {}
  }
})
