import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tiiuae/falcon-180B",
  "archKey": "tiiuae_falcon_180b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P5",
  "displayName": "Falcon-180B",
  "paperOrFamily": "tiiuae - Causal Parallel-Block LLM",
  "summary": "Falcon-180B (tiiuae/falcon-180B) implements Causal Parallel-Block LLM via FalconForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 65 HF downloads).",
  "mechanisms": [
    "FalconForCausalLM backbone (falcon)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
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
        "title": "Causal Parallel-Block LLM",
        "detail": "FalconForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Falcon-180B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Falcon-180B Live Walkthrough",
    "focusSummary": "Traces Falcon-180B across Causal Parallel-Block LLM (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
