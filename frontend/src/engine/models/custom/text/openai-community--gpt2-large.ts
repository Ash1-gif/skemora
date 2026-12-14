import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai-community/gpt2-large",
  "archKey": "openai_community_gpt2_large_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "gpt2-large",
  "paperOrFamily": "openai-community - Causal Dense LLM Decoder",
  "summary": "gpt2-large (openai-community/gpt2-large) implements Causal Dense LLM Decoder via GPT2LMHeadModel (36 layers, D=1280; 1,305,592 HF downloads).",
  "mechanisms": [
    "GPT2LMHeadModel backbone (gpt2)",
    "36 layers with D=1280, 20 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 36,
    "heads": 20,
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
        "title": "36 layers / 20 heads",
        "detail": "D=1280 - GPT2LMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "gpt2-large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "gpt2-large Live Walkthrough",
    "focusSummary": "Traces gpt2-large across Causal Dense LLM Decoder (36 layers, D=1280).",
    "stageNarrations": {}
  }
})
