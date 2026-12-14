import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-1.7B",
  "archKey": "qwen_qwen3_1_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "Qwen3-1.7B",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen3-1.7B (Qwen/Qwen3-1.7B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (28 layers, D=2048; 1,902,688 HF downloads).",
  "mechanisms": [
    "Qwen3ForCausalLM backbone (qwen3)",
    "28 layers with D=2048, 16 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 28,
    "heads": 16,
    "kvHeads": 8,
    "intermediate": 6144,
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
        "title": "28 layers / 16 heads (8 KV)",
        "detail": "D=2048 - Qwen3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3-1.7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-1.7B Live Walkthrough",
    "focusSummary": "Traces Qwen3-1.7B across Causal Dense LLM Decoder (28 layers, D=2048).",
    "stageNarrations": {}
  }
})
