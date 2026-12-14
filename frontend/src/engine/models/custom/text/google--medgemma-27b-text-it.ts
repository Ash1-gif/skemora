import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/medgemma-27b-text-it",
  "archKey": "google_medgemma_27b_text_it_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "MedGemma 27B",
  "paperOrFamily": "google - Causal Dense LLM Decoder",
  "summary": "MedGemma 27B (google/medgemma-27b-text-it) implements Causal Dense LLM Decoder via Gemma3ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 50,796 HF downloads).",
  "mechanisms": [
    "Gemma3ForCausalLM backbone (gemma3_text)",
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
        "detail": "Gemma3ForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "Gemma3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MedGemma 27B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MedGemma 27B Live Walkthrough",
    "focusSummary": "Traces MedGemma 27B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
