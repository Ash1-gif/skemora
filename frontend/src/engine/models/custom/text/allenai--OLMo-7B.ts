import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/OLMo-7B",
  "archKey": "allenai_olmo_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "OLMo-7B",
  "paperOrFamily": "allenai - Causal Dense LLM Decoder",
  "summary": "OLMo-7B (allenai/OLMo-7B) implements Causal Dense LLM Decoder via OLMoForCausalLM (3 architectural stages, D=4096; 3,308 HF downloads).",
  "mechanisms": [
    "OLMoForCausalLM backbone (hf_olmo)",
    "3 architectural stages with D=4096",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 4096,
    "vocab": 50280
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "OLMoForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Causal Dense LLM",
        "detail": "D=4096 - OLMoForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OLMo-7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OLMo-7B Live Walkthrough",
    "focusSummary": "Traces OLMo-7B across Causal Dense LLM Decoder (3 architectural stages, D=4096).",
    "stageNarrations": {}
  }
})
