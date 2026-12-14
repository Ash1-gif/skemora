import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bigcode/starcoder2-7b",
  "archKey": "bigcode_starcoder2_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "StarCoder2 7B",
  "paperOrFamily": "bigcode - Causal Dense LLM Decoder",
  "summary": "StarCoder2 7B (bigcode/starcoder2-7b) implements Causal Dense LLM Decoder via Starcoder2ForCausalLM (32 layers, D=4608; 13,298 HF downloads).",
  "mechanisms": [
    "Starcoder2ForCausalLM backbone (starcoder2)",
    "32 layers with D=4608, 36 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 4608,
    "layers": 32,
    "heads": 36,
    "kvHeads": 4,
    "intermediate": 18432,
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
        "title": "32 layers / 36 heads (4 KV)",
        "detail": "D=4608 - Starcoder2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "StarCoder2 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "StarCoder2 7B Live Walkthrough",
    "focusSummary": "Traces StarCoder2 7B across Causal Dense LLM Decoder (32 layers, D=4608).",
    "stageNarrations": {}
  }
})
