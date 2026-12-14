import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/gemma-2-9b-it",
  "archKey": "google_gemma_2_9b_it_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Gemma 2 9B",
  "paperOrFamily": "google - Causal Dense LLM Decoder",
  "summary": "Gemma 2 9B (google/gemma-2-9b-it) implements Causal Dense LLM Decoder via Gemma2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 478,276 HF downloads).",
  "mechanisms": [
    "Gemma2ForCausalLM backbone (gemma2)",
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
        "detail": "Gemma2ForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "Gemma2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Gemma 2 9B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Gemma 2 9B Live Walkthrough",
    "focusSummary": "Traces Gemma 2 9B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
