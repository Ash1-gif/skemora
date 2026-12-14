import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "meta-llama/Llama-2-7b-hf",
  "archKey": "meta_llama_llama_2_7b_hf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Llama 2 7B",
  "paperOrFamily": "meta-llama - Causal Dense LLM Decoder",
  "summary": "Llama 2 7B (meta-llama/Llama-2-7b-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 146,751 HF downloads).",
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
    "focusLabel": "Llama 2 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama 2 7B Live Walkthrough",
    "focusSummary": "Traces Llama 2 7B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
