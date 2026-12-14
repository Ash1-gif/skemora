import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "lmstudio-community/Qwen3-4B-GGUF",
  "archKey": "lmstudio_community_qwen3_4b_gguf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Qwen3-4B-GGUF",
  "paperOrFamily": "lmstudio-community - Causal Dense LLM Decoder",
  "summary": "Qwen3-4B-GGUF (lmstudio-community/Qwen3-4B-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 14,064 HF downloads).",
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
    "focusLabel": "Qwen3-4B-GGUF Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-4B-GGUF Live Walkthrough",
    "focusSummary": "Traces Qwen3-4B-GGUF across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
