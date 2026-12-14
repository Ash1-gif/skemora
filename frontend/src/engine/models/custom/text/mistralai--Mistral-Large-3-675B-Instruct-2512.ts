import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mistral-Large-3-675B-Instruct-2512",
  "archKey": "mistralai_mistral_large_3_675b_instruct_2512_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Mistral Large 3",
  "paperOrFamily": "mistralai - Causal Dense LLM Decoder",
  "summary": "Mistral Large 3 (mistralai/Mistral-Large-3-675B-Instruct-2512) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 3,521 HF downloads).",
  "mechanisms": [
    "Causal Dense LLM Decoder backbone (causal_dense_llm)",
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
        "detail": "Causal Dense LLM Decoder"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "Causal Dense LLM Decoder"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Mistral Large 3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mistral Large 3 Live Walkthrough",
    "focusSummary": "Traces Mistral Large 3 across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
