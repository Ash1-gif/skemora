import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "TheBloke/Mistral-7B-Instruct-v0.2-GGUF",
  "archKey": "thebloke_mistral_7b_instruct_v0_2_gguf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Mistral-7B-Instruct-v0.2-GGUF",
  "paperOrFamily": "TheBloke - Causal Dense LLM Decoder",
  "summary": "Mistral-7B-Instruct-v0.2-GGUF (TheBloke/Mistral-7B-Instruct-v0.2-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 75,225 HF downloads).",
  "mechanisms": [
    "Causal Dense LLM Decoder backbone (mistral)",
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
    "focusLabel": "Mistral-7B-Instruct-v0.2-GGUF Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mistral-7B-Instruct-v0.2-GGUF Live Walkthrough",
    "focusSummary": "Traces Mistral-7B-Instruct-v0.2-GGUF across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
