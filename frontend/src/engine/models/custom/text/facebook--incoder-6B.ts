import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/incoder-6B",
  "archKey": "facebook_incoder_6b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "InCoder 6B",
  "paperOrFamily": "facebook - Causal Dense LLM Decoder",
  "summary": "InCoder 6B (facebook/incoder-6B) implements Causal Dense LLM Decoder via XGLMForCausalLM (32 layers, D=4096; 453 HF downloads).",
  "mechanisms": [
    "XGLMForCausalLM backbone (xglm)",
    "32 layers with D=4096",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "intermediate": 16384,
    "vocab": 50518,
    "contextLength": 2049
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "2,049 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers",
        "detail": "D=4096 - XGLMForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "InCoder 6B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "InCoder 6B Live Walkthrough",
    "focusSummary": "Traces InCoder 6B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
