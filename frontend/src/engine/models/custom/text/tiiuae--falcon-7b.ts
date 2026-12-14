import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tiiuae/falcon-7b",
  "archKey": "tiiuae_falcon_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P2",
  "displayName": "falcon-7b",
  "paperOrFamily": "tiiuae - Causal Parallel-Block LLM",
  "summary": "falcon-7b (tiiuae/falcon-7b) implements Causal Parallel-Block LLM via FalconForCausalLM (32 layers, D=4544; 135,393 HF downloads).",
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
    "focusLabel": "falcon-7b Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "falcon-7b Live Walkthrough",
    "focusSummary": "Traces falcon-7b across Causal Parallel-Block LLM (32 layers, D=4544).",
    "stageNarrations": {}
  }
})
