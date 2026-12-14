import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/gemma-3-1b-it",
  "archKey": "google_gemma_3_1b_it_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Gemma 3 1B",
  "paperOrFamily": "google - Causal Dense LLM Decoder",
  "summary": "Gemma 3 1B (google/gemma-3-1b-it) implements Causal Dense LLM Decoder via Gemma3ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 194,595 HF downloads).",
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
    "focusLabel": "Gemma 3 1B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Gemma 3 1B Live Walkthrough",
    "focusSummary": "Traces Gemma 3 1B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
