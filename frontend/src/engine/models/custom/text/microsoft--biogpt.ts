import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/biogpt",
  "archKey": "microsoft_biogpt_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "BioGPT",
  "paperOrFamily": "microsoft - Causal Dense LLM Decoder",
  "summary": "BioGPT (microsoft/biogpt) implements Causal Dense LLM Decoder via BioGptForCausalLM (24 layers, D=1024; 13,235 HF downloads).",
  "mechanisms": [
    "BioGptForCausalLM backbone (biogpt)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 42384,
    "contextLength": 1024
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,024 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - BioGptForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BioGPT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BioGPT Live Walkthrough",
    "focusSummary": "Traces BioGPT across Causal Dense LLM Decoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
