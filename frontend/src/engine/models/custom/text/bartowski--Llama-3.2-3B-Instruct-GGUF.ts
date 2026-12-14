import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bartowski/Llama-3.2-3B-Instruct-GGUF",
  "archKey": "bartowski_llama_3_2_3b_instruct_gguf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Llama-3.2-3B-Instruct-GGUF",
  "paperOrFamily": "bartowski - Causal Dense LLM Decoder",
  "summary": "Llama-3.2-3B-Instruct-GGUF (bartowski/Llama-3.2-3B-Instruct-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 191,520 HF downloads).",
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
    "focusLabel": "Llama-3.2-3B-Instruct-GGUF Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama-3.2-3B-Instruct-GGUF Live Walkthrough",
    "focusSummary": "Traces Llama-3.2-3B-Instruct-GGUF across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
