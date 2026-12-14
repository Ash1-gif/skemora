import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/gemma-7b",
  "archKey": "google_gemma_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "gemma-7b",
  "paperOrFamily": "google - Causal Dense LLM Decoder",
  "summary": "gemma-7b (google/gemma-7b) implements Causal Dense LLM Decoder via GemmaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 39,598 HF downloads).",
  "mechanisms": [
    "GemmaForCausalLM backbone (gemma)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Causal Dense LLM Decoder"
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
        "detail": "GemmaForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "GemmaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "gemma-7b Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "gemma-7b Live Walkthrough",
    "focusSummary": "Traces gemma-7b across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
