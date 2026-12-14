import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai-community/gpt2-xl",
  "archKey": "openai_community_gpt2_xl_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "GPT-2 XL",
  "paperOrFamily": "openai-community - Causal Dense LLM Decoder",
  "summary": "GPT-2 XL (openai-community/gpt2-xl) implements Causal Dense LLM Decoder via GPT2LMHeadModel (48 layers, D=1600; 55,703 HF downloads).",
  "mechanisms": [
    "GPT2LMHeadModel backbone (gpt2)",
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
        "title": "48 layers / 25 heads",
        "detail": "D=1600 - GPT2LMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GPT-2 XL Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GPT-2 XL Live Walkthrough",
    "focusSummary": "Traces GPT-2 XL across Causal Dense LLM Decoder (48 layers, D=1600).",
    "stageNarrations": {}
  }
})
