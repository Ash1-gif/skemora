import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-14B",
  "archKey": "qwen_qwen3_14b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P0",
  "displayName": "Qwen3-14B",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen3-14B (Qwen/Qwen3-14B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (40 layers, D=5120; 12,686,084 HF downloads).",
  "mechanisms": [
    "Qwen3ForCausalLM backbone (qwen3)",
    "40 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 40,
    "heads": 40,
    "kvHeads": 8,
    "intermediate": 17408,
    "vocab": 151936,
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
        "title": "40 layers / 40 heads (8 KV)",
        "detail": "D=5120 - Qwen3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3-14B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-14B Live Walkthrough",
    "focusSummary": "Traces Qwen3-14B across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
