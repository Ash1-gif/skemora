import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mistral-Large-Instruct-2407",
  "archKey": "mistralai_mistral_large_instruct_2407_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Mistral Large 2 (123B)",
  "paperOrFamily": "mistralai - Causal Dense LLM Decoder",
  "summary": "Mistral Large 2 (123B) (mistralai/Mistral-Large-Instruct-2407) implements Causal Dense LLM Decoder via MistralForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 3,473 HF downloads).",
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
    "focusLabel": "Mistral Large 2 (123B) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mistral Large 2 (123B) Live Walkthrough",
    "focusSummary": "Traces Mistral Large 2 (123B) across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
