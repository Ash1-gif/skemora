import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/opt-350m",
  "archKey": "facebook_opt_350m_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "opt-350m",
  "paperOrFamily": "facebook - Causal Dense LLM Decoder",
  "summary": "opt-350m (facebook/opt-350m) implements Causal Dense LLM Decoder via OPTForCausalLM (24 layers, D=1024; 166,570 HF downloads).",
  "mechanisms": [
    "OPTForCausalLM backbone (opt)",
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
    "intermediate": 4096,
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - OPTForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "opt-350m Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "opt-350m Live Walkthrough",
    "focusSummary": "Traces opt-350m across Causal Dense LLM Decoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
