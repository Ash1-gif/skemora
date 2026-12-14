import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/QwQ-32B",
  "archKey": "qwen_qwq_32b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "QwQ-32B",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "QwQ-32B (Qwen/QwQ-32B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (64 layers, D=5120; 31,107 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "64 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 64,
    "heads": 40,
    "kvHeads": 8,
    "intermediate": 27648,
    "vocab": 152064,
    "contextLength": 40960
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "40,960 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "64 layers / 40 heads (8 KV)",
        "detail": "D=5120 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "QwQ-32B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "QwQ-32B Live Walkthrough",
    "focusSummary": "Traces QwQ-32B across Causal Dense LLM Decoder (64 layers, D=5120).",
    "stageNarrations": {}
  }
})
