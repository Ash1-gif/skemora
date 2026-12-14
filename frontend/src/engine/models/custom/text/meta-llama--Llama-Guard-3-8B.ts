import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "meta-llama/Llama-Guard-3-8B",
  "archKey": "meta_llama_llama_guard_3_8b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Llama Guard 3 8B",
  "paperOrFamily": "meta-llama - Causal Dense LLM Decoder",
  "summary": "Llama Guard 3 8B (meta-llama/Llama-Guard-3-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 83,168 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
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
        "detail": "LlamaForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Llama Guard 3 8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama Guard 3 8B Live Walkthrough",
    "focusSummary": "Traces Llama Guard 3 8B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
