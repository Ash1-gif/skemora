import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/gemma-2b-it",
  "archKey": "google_gemma_2b_it_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Gemma 1 2B",
  "paperOrFamily": "google - Causal Dense LLM Decoder",
  "summary": "Gemma 1 2B (google/gemma-2b-it) implements Causal Dense LLM Decoder via GemmaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 12,450 HF downloads).",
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
    "focusLabel": "Gemma 1 2B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Gemma 1 2B Live Walkthrough",
    "focusSummary": "Traces Gemma 1 2B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
