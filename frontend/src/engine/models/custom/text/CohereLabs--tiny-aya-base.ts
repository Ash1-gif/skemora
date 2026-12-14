import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "CohereLabs/tiny-aya-base",
  "archKey": "coherelabs_tiny_aya_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Tiny Aya 3.35B",
  "paperOrFamily": "CohereLabs - Causal Dense LLM Decoder",
  "summary": "Tiny Aya 3.35B (CohereLabs/tiny-aya-base) implements Causal Dense LLM Decoder via Cohere2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 4,951 HF downloads).",
  "mechanisms": [
    "Cohere2ForCausalLM backbone (cohere2)",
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
        "detail": "Cohere2ForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "Cohere2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Tiny Aya 3.35B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Tiny Aya 3.35B Live Walkthrough",
    "focusSummary": "Traces Tiny Aya 3.35B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
