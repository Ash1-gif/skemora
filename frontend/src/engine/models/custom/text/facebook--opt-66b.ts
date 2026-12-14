import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/opt-66b",
  "archKey": "facebook_opt_66b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "OPT 66B",
  "paperOrFamily": "facebook - Causal Dense LLM Decoder",
  "summary": "OPT 66B (facebook/opt-66b) implements Causal Dense LLM Decoder via OPTForCausalLM (64 layers, D=9216; 4,909 HF downloads).",
  "mechanisms": [
    "OPTForCausalLM backbone (opt)",
    "64 layers with D=9216, 72 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 9216,
    "layers": 64,
    "heads": 72,
    "intermediate": 36864,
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
        "title": "64 layers / 72 heads",
        "detail": "D=9216 - OPTForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OPT 66B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OPT 66B Live Walkthrough",
    "focusSummary": "Traces OPT 66B across Causal Dense LLM Decoder (64 layers, D=9216).",
    "stageNarrations": {}
  }
})
