import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ai4bharat/Airavata",
  "archKey": "ai4bharat_airavata_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Airavata",
  "paperOrFamily": "ai4bharat - Causal Dense LLM Decoder",
  "summary": "Airavata (ai4bharat/Airavata) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 114 HF downloads).",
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
    "focusLabel": "Airavata Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Airavata Live Walkthrough",
    "focusSummary": "Traces Airavata across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
