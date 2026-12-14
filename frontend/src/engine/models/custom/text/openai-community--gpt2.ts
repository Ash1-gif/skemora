import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai-community/gpt2",
  "archKey": "openai_community_gpt2_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P0",
  "displayName": "GPT-2",
  "paperOrFamily": "openai-community - Causal Dense LLM Decoder",
  "summary": "GPT-2 (openai-community/gpt2) implements Causal Dense LLM Decoder via GPT2LMHeadModel (12 layers, D=768; 31,202,507 HF downloads).",
  "mechanisms": [
    "GPT2LMHeadModel backbone (gpt2)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - GPT2LMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GPT-2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GPT-2 Live Walkthrough",
    "focusSummary": "Traces GPT-2 across Causal Dense LLM Decoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
