import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tiiuae/falcon-7b-instruct",
  "archKey": "tiiuae_falcon_7b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P3",
  "displayName": "Falcon-7B",
  "paperOrFamily": "tiiuae - Causal Parallel-Block LLM",
  "summary": "Falcon-7B (tiiuae/falcon-7b-instruct) implements Causal Parallel-Block LLM via FalconForCausalLM (32 layers, D=4544; 58,112 HF downloads).",
  "mechanisms": [
    "FalconForCausalLM backbone (falcon)",
    "32 layers with D=4544, 71 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4544,
    "layers": 32,
    "heads": 71,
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
        "title": "32 layers / 71 heads",
        "detail": "D=4544 - FalconForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Falcon-7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Falcon-7B Live Walkthrough",
    "focusSummary": "Traces Falcon-7B across Causal Parallel-Block LLM (32 layers, D=4544).",
    "stageNarrations": {}
  }
})
