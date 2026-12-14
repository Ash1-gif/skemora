import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "dunzhang/stella_en_1.5B_v5",
  "archKey": "dunzhang_stella_en_1_5b_v5_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Stella EN 1.5B v5",
  "paperOrFamily": "dunzhang - Causal Dense LLM Decoder",
  "summary": "Stella EN 1.5B v5 (dunzhang/stella_en_1.5B_v5) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=1536; 8,299 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "28 layers with D=1536, 12 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 1536,
    "layers": 28,
    "heads": 12,
    "kvHeads": 2,
    "intermediate": 8960,
    "vocab": 151646,
    "contextLength": 131072
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 12 heads (2 KV)",
        "detail": "D=1536 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Stella EN 1.5B v5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Stella EN 1.5B v5 Live Walkthrough",
    "focusSummary": "Traces Stella EN 1.5B v5 across Causal Dense LLM Decoder (28 layers, D=1536).",
    "stageNarrations": {}
  }
})
