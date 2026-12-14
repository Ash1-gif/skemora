import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "CohereLabs/c4ai-command-r-plus",
  "archKey": "coherelabs_c4ai_command_r_plus_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P5",
  "displayName": "Cohere Command R+",
  "paperOrFamily": "CohereLabs - Causal Parallel-Block LLM",
  "summary": "Cohere Command R+ (CohereLabs/c4ai-command-r-plus) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 625 HF downloads).",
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
    "focusLabel": "Cohere Command R+ Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Cohere Command R+ Live Walkthrough",
    "focusSummary": "Traces Cohere Command R+ across Causal Parallel-Block LLM (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
