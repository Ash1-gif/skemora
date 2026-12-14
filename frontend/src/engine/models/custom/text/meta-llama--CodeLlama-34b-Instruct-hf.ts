import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "meta-llama/CodeLlama-34b-Instruct-hf",
  "archKey": "meta_llama_codellama_34b_instruct_hf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "CodeLlama 34B",
  "paperOrFamily": "meta-llama - Causal Dense LLM Decoder",
  "summary": "CodeLlama 34B (meta-llama/CodeLlama-34b-Instruct-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 263 HF downloads).",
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
    "focusLabel": "CodeLlama 34B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "CodeLlama 34B Live Walkthrough",
    "focusSummary": "Traces CodeLlama 34B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
