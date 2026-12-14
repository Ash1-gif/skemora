import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "CohereLabs/c4ai-command-a-03-2025",
  "archKey": "coherelabs_c4ai_command_a_03_2025_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Cohere Command A",
  "paperOrFamily": "CohereLabs - Causal Dense LLM Decoder",
  "summary": "Cohere Command A (CohereLabs/c4ai-command-a-03-2025) implements Causal Dense LLM Decoder via Cohere2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 1,893 HF downloads).",
  "mechanisms": [
    "Cohere2ForCausalLM backbone (cohere2)",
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
        "detail": "Cohere2ForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "Cohere2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Cohere Command A Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Cohere Command A Live Walkthrough",
    "focusSummary": "Traces Cohere Command A across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
