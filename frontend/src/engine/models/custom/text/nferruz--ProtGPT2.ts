import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nferruz/ProtGPT2",
  "archKey": "nferruz_protgpt2_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "ProtGPT2",
  "paperOrFamily": "nferruz - Causal Dense LLM Decoder",
  "summary": "ProtGPT2 (nferruz/ProtGPT2) implements Causal Dense LLM Decoder via GPT2LMHeadModel (36 layers, D=1280; 8,831 HF downloads).",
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
    "focusLabel": "ProtGPT2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ProtGPT2 Live Walkthrough",
    "focusSummary": "Traces ProtGPT2 across Causal Dense LLM Decoder (36 layers, D=1280).",
    "stageNarrations": {}
  }
})
