import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen-72B",
  "archKey": "qwen_qwen_72b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Qwen-72B",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen-72B (Qwen/Qwen-72B) implements Causal Dense LLM Decoder via QWenLMHeadModel (80 layers, D=8192; 2,212 HF downloads).",
  "mechanisms": [
    "QWenLMHeadModel backbone (qwen)",
    "80 layers with D=8192, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 80,
    "heads": 64,
    "intermediate": 49152,
    "vocab": 152064,
    "contextLength": 32768
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "32,768 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "80 layers / 64 heads",
        "detail": "D=8192 - QWenLMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen-72B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen-72B Live Walkthrough",
    "focusSummary": "Traces Qwen-72B across Causal Dense LLM Decoder (80 layers, D=8192).",
    "stageNarrations": {}
  }
})
