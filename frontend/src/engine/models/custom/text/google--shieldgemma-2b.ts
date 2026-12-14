import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/shieldgemma-2b",
  "archKey": "google_shieldgemma_2b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "ShieldGemma 2B",
  "paperOrFamily": "google - Causal Dense LLM Decoder",
  "summary": "ShieldGemma 2B (google/shieldgemma-2b) implements Causal Dense LLM Decoder via Gemma2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 2,002 HF downloads).",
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
    "focusLabel": "ShieldGemma 2B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ShieldGemma 2B Live Walkthrough",
    "focusSummary": "Traces ShieldGemma 2B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
