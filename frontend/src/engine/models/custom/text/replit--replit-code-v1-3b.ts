import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "replit/replit-code-v1-3b",
  "archKey": "replit_replit_code_v1_3b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Replit Code v1 3B",
  "paperOrFamily": "replit - Causal Dense LLM Decoder",
  "summary": "Replit Code v1 3B (replit/replit-code-v1-3b) implements Causal Dense LLM Decoder via MPTForCausalLM (3 architectural stages, D=2560; 2,042 HF downloads).",
  "mechanisms": [
    "MPTForCausalLM backbone (mpt)",
    "3 architectural stages with D=2560",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 2560,
    "vocab": 32768,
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
        "title": "Causal Dense LLM",
        "detail": "D=2560 - MPTForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Replit Code v1 3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Replit Code v1 3B Live Walkthrough",
    "focusSummary": "Traces Replit Code v1 3B across Causal Dense LLM Decoder (3 architectural stages, D=2560).",
    "stageNarrations": {}
  }
})
