import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "neuphonic/neutts-air",
  "archKey": "neuphonic_neutts_air_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "neutts-air",
  "paperOrFamily": "neuphonic - Causal Dense LLM Decoder",
  "summary": "neutts-air (neuphonic/neutts-air) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 2,844 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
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
        "detail": "Qwen2ForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "neutts-air Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "neutts-air Live Walkthrough",
    "focusSummary": "Traces neutts-air across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
