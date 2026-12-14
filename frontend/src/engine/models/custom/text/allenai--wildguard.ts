import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/wildguard",
  "archKey": "allenai_wildguard_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "WildGuard 7B",
  "paperOrFamily": "allenai - Causal Dense LLM Decoder",
  "summary": "WildGuard 7B (allenai/wildguard) implements Causal Dense LLM Decoder via MistralForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 154,280 HF downloads).",
  "mechanisms": [
    "MistralForCausalLM backbone (mistral)",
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
        "detail": "MistralForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "WildGuard 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "WildGuard 7B Live Walkthrough",
    "focusSummary": "Traces WildGuard 7B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
