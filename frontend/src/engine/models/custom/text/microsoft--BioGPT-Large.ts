import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/BioGPT-Large",
  "archKey": "microsoft_biogpt_large_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "BioGPT Large",
  "paperOrFamily": "microsoft - Causal Dense LLM Decoder",
  "summary": "BioGPT Large (microsoft/BioGPT-Large) implements Causal Dense LLM Decoder via BioGptForCausalLM (48 layers, D=1600; 1,548 HF downloads).",
  "mechanisms": [
    "BioGptForCausalLM backbone (biogpt)",
    "48 layers with D=1600, 25 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1600,
    "layers": 48,
    "heads": 25,
    "intermediate": 6400,
    "vocab": 57717,
    "contextLength": 2048
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "2,048 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "48 layers / 25 heads",
        "detail": "D=1600 - BioGptForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BioGPT Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BioGPT Large Live Walkthrough",
    "focusSummary": "Traces BioGPT Large across Causal Dense LLM Decoder (48 layers, D=1600).",
    "stageNarrations": {}
  }
})
