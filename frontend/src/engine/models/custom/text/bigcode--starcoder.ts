import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bigcode/starcoder",
  "archKey": "bigcode_starcoder_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "StarCoder 15.5B",
  "paperOrFamily": "bigcode - Causal Dense LLM Decoder",
  "summary": "StarCoder 15.5B (bigcode/starcoder) implements Causal Dense LLM Decoder via GPTBigCodeForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 3,798 HF downloads).",
  "mechanisms": [
    "GPTBigCodeForCausalLM backbone (gpt_bigcode)",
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
        "detail": "GPTBigCodeForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM Decoder",
        "detail": "GPTBigCodeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "StarCoder 15.5B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "StarCoder 15.5B Live Walkthrough",
    "focusSummary": "Traces StarCoder 15.5B across Causal Dense LLM Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
