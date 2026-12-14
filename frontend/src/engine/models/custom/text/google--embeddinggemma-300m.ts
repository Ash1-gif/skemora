import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/embeddinggemma-300m",
  "archKey": "google_embeddinggemma_300m_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "embeddinggemma-300m",
  "paperOrFamily": "google - Causal Dense LLM Decoder",
  "summary": "embeddinggemma-300m (google/embeddinggemma-300m) implements Causal Dense LLM Decoder via Gemma3TextModel (3 architectural stages, multi-stage latent tensor pipeline; 1,214,424 HF downloads).",
  "mechanisms": [
    "Gemma3TextModel backbone (gemma3_text)",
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
        "detail": "Gemma3TextModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "Gemma3TextModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "embeddinggemma-300m Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "embeddinggemma-300m Live Walkthrough",
    "focusSummary": "Traces embeddinggemma-300m across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
