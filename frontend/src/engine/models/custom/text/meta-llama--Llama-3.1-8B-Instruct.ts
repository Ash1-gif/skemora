import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "meta-llama/Llama-3.1-8B-Instruct",
  "archKey": "meta_llama_llama_3_1_8b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "Llama 3.1 8B Instruct",
  "paperOrFamily": "meta-llama - Causal Dense LLM Decoder",
  "summary": "Llama 3.1 8B Instruct (meta-llama/Llama-3.1-8B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 3,443,437 HF downloads).",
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
    "focusLabel": "Llama 3.1 8B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama 3.1 8B Instruct Live Walkthrough",
    "focusSummary": "Traces Llama 3.1 8B Instruct across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
