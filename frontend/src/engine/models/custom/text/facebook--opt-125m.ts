import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/opt-125m",
  "archKey": "facebook_opt_125m_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P0",
  "displayName": "opt-125m",
  "paperOrFamily": "facebook - Causal Dense LLM Decoder",
  "summary": "opt-125m (facebook/opt-125m) implements Causal Dense LLM Decoder via OPTForCausalLM (12 layers, D=768; 5,592,746 HF downloads).",
  "mechanisms": [
    "OPTForCausalLM backbone (opt)",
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
    "intermediate": 3072,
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - OPTForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "opt-125m Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "opt-125m Live Walkthrough",
    "focusSummary": "Traces opt-125m across Causal Dense LLM Decoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
