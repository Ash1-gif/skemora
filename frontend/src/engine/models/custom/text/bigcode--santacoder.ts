import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bigcode/santacoder",
  "archKey": "bigcode_santacoder_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "SantaCoder",
  "paperOrFamily": "bigcode - Causal Dense LLM Decoder",
  "summary": "SantaCoder (bigcode/santacoder) implements Causal Dense LLM Decoder via GPT2LMHeadCustomModel (24 layers, D=2048; 6,625 HF downloads).",
  "mechanisms": [
    "GPT2LMHeadCustomModel backbone (gpt2)",
    "24 layers with D=2048, 16 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 24,
    "heads": 16,
    "intermediate": 8192,
    "vocab": 49280,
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
        "title": "24 layers / 16 heads",
        "detail": "D=2048 - GPT2LMHeadCustomModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SantaCoder Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SantaCoder Live Walkthrough",
    "focusSummary": "Traces SantaCoder across Causal Dense LLM Decoder (24 layers, D=2048).",
    "stageNarrations": {}
  }
})
