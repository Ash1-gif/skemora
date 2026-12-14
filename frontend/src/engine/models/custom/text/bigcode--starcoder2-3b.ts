import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bigcode/starcoder2-3b",
  "archKey": "bigcode_starcoder2_3b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "StarCoder2 3B",
  "paperOrFamily": "bigcode - Causal Dense LLM Decoder",
  "summary": "StarCoder2 3B (bigcode/starcoder2-3b) implements Causal Dense LLM Decoder via Starcoder2ForCausalLM (30 layers, D=3072; 29,347 HF downloads).",
  "mechanisms": [
    "Starcoder2ForCausalLM backbone (starcoder2)",
    "30 layers with D=3072, 24 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 30,
    "heads": 24,
    "kvHeads": 2,
    "intermediate": 12288,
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
        "title": "30 layers / 24 heads (2 KV)",
        "detail": "D=3072 - Starcoder2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "StarCoder2 3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "StarCoder2 3B Live Walkthrough",
    "focusSummary": "Traces StarCoder2 3B across Causal Dense LLM Decoder (30 layers, D=3072).",
    "stageNarrations": {}
  }
})
