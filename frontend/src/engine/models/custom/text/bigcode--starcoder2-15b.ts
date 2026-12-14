import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bigcode/starcoder2-15b",
  "archKey": "bigcode_starcoder2_15b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "StarCoder2 15B",
  "paperOrFamily": "bigcode - Causal Dense LLM Decoder",
  "summary": "StarCoder2 15B (bigcode/starcoder2-15b) implements Causal Dense LLM Decoder via Starcoder2ForCausalLM (40 layers, D=6144; 4,724 HF downloads).",
  "mechanisms": [
    "Starcoder2ForCausalLM backbone (starcoder2)",
    "40 layers with D=6144, 48 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 40,
    "heads": 48,
    "kvHeads": 4,
    "intermediate": 24576,
    "vocab": 49152,
    "contextLength": 16384
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "16,384 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "40 layers / 48 heads (4 KV)",
        "detail": "D=6144 - Starcoder2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "StarCoder2 15B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "StarCoder2 15B Live Walkthrough",
    "focusSummary": "Traces StarCoder2 15B across Causal Dense LLM Decoder (40 layers, D=6144).",
    "stageNarrations": {}
  }
})
