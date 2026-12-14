import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "CohereForAI/aya-23-8B",
  "archKey": "cohereforai_aya_23_8b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P4",
  "displayName": "aya-23-8B",
  "paperOrFamily": "CohereForAI - Causal Parallel-Block LLM",
  "summary": "aya-23-8B (CohereForAI/aya-23-8B) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 4,377 HF downloads).",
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
    "focusLabel": "aya-23-8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "aya-23-8B Live Walkthrough",
    "focusSummary": "Traces aya-23-8B across Causal Parallel-Block LLM (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
