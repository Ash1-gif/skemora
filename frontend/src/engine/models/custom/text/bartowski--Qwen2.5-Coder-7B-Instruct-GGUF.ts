import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bartowski/Qwen2.5-Coder-7B-Instruct-GGUF",
  "archKey": "bartowski_qwen2_5_coder_7b_instruct_gguf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Qwen2.5-Coder-7B-Instruct-GGUF",
  "paperOrFamily": "bartowski - Causal Dense LLM Decoder",
  "summary": "Qwen2.5-Coder-7B-Instruct-GGUF (bartowski/Qwen2.5-Coder-7B-Instruct-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 120,562 HF downloads).",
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
    "focusLabel": "Qwen2.5-Coder-7B-Instruct-GGUF Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2.5-Coder-7B-Instruct-GGUF Live Walkthrough",
    "focusSummary": "Traces Qwen2.5-Coder-7B-Instruct-GGUF across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
