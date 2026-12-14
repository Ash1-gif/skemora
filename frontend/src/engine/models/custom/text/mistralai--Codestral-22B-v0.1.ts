import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Codestral-22B-v0.1",
  "archKey": "mistralai_codestral_22b_v0_1_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Codestral 22B",
  "paperOrFamily": "mistralai - Causal Dense LLM Decoder",
  "summary": "Codestral 22B (mistralai/Codestral-22B-v0.1) implements Causal Dense LLM Decoder via MistralForCausalLM (56 layers, D=6144; 3,865 HF downloads).",
  "mechanisms": [
    "MistralForCausalLM backbone (mistral)",
    "56 layers with D=6144, 48 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 56,
    "heads": 48,
    "kvHeads": 8,
    "intermediate": 16384,
    "vocab": 32768,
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
        "title": "56 layers / 48 heads (8 KV)",
        "detail": "D=6144 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Codestral 22B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Codestral 22B Live Walkthrough",
    "focusSummary": "Traces Codestral 22B across Causal Dense LLM Decoder (56 layers, D=6144).",
    "stageNarrations": {}
  }
})
