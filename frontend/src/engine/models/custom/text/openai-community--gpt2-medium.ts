import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai-community/gpt2-medium",
  "archKey": "openai_community_gpt2_medium_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "gpt2-medium",
  "paperOrFamily": "openai-community - Causal Dense LLM Decoder",
  "summary": "gpt2-medium (openai-community/gpt2-medium) implements Causal Dense LLM Decoder via GPT2LMHeadModel (24 layers, D=1024; 159,267 HF downloads).",
  "mechanisms": [
    "GPT2LMHeadModel backbone (gpt2)",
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
    "vocab": 50257,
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
        "detail": "D=1024 - GPT2LMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "gpt2-medium Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "gpt2-medium Live Walkthrough",
    "focusSummary": "Traces gpt2-medium across Causal Dense LLM Decoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
