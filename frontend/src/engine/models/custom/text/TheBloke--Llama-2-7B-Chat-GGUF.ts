import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "TheBloke/Llama-2-7B-Chat-GGUF",
  "archKey": "thebloke_llama_2_7b_chat_gguf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Llama-2-7B-Chat-GGUF",
  "paperOrFamily": "TheBloke - Causal Dense LLM Decoder",
  "summary": "Llama-2-7B-Chat-GGUF (TheBloke/Llama-2-7B-Chat-GGUF) implements Causal Dense LLM Decoder via Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline; 46,266 HF downloads).",
  "mechanisms": [
    "Causal Dense LLM Decoder backbone (llama)",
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
    "focusLabel": "Llama-2-7B-Chat-GGUF Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama-2-7B-Chat-GGUF Live Walkthrough",
    "focusSummary": "Traces Llama-2-7B-Chat-GGUF across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
