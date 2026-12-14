import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/opt-1.3b",
  "archKey": "facebook_opt_1_3b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "opt-1.3b",
  "paperOrFamily": "facebook - Causal Dense LLM Decoder",
  "summary": "opt-1.3b (facebook/opt-1.3b) implements Causal Dense LLM Decoder via OPTForCausalLM (24 layers, D=2048; 46,930 HF downloads).",
  "mechanisms": [
    "OPTForCausalLM backbone (opt)",
    "24 layers with D=2048, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 24,
    "heads": 32,
    "intermediate": 8192,
    "vocab": 50272,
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
        "title": "24 layers / 32 heads",
        "detail": "D=2048 - OPTForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "opt-1.3b Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "opt-1.3b Live Walkthrough",
    "focusSummary": "Traces opt-1.3b across Causal Dense LLM Decoder (24 layers, D=2048).",
    "stageNarrations": {}
  }
})
