import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "CohereForAI/aya-expanse-32b",
  "archKey": "cohereforai_aya_expanse_32b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P4",
  "displayName": "Aya Expanse 32B",
  "paperOrFamily": "CohereForAI - Causal Parallel-Block LLM",
  "summary": "Aya Expanse 32B (CohereForAI/aya-expanse-32b) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 5,267 HF downloads).",
  "mechanisms": [
    "CohereForCausalLM backbone (cohere)",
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
        "detail": "CohereForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Parallel-Block LLM",
        "detail": "CohereForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Aya Expanse 32B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Aya Expanse 32B Live Walkthrough",
    "focusSummary": "Traces Aya Expanse 32B across Causal Parallel-Block LLM (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
