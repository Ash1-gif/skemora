import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/codegemma-7b-it",
  "archKey": "google_codegemma_7b_it_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "CodeGemma 7B",
  "paperOrFamily": "google - Causal Dense LLM Decoder",
  "summary": "CodeGemma 7B (google/codegemma-7b-it) implements Causal Dense LLM Decoder via GemmaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 1,352 HF downloads).",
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
    "focusLabel": "CodeGemma 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "CodeGemma 7B Live Walkthrough",
    "focusSummary": "Traces CodeGemma 7B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
