import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tiiuae/falcon-40b-instruct",
  "archKey": "tiiuae_falcon_40b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P4",
  "displayName": "Falcon-40B",
  "paperOrFamily": "tiiuae - Causal Parallel-Block LLM",
  "summary": "Falcon-40B (tiiuae/falcon-40b-instruct) implements Causal Parallel-Block LLM via FalconForCausalLM (60 layers, D=8192; 2,636 HF downloads).",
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
    "focusLabel": "Falcon-40B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Falcon-40B Live Walkthrough",
    "focusSummary": "Traces Falcon-40B across Causal Parallel-Block LLM (60 layers, D=8192).",
    "stageNarrations": {}
  }
})
