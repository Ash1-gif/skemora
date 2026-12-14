import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-Reranker-4B",
  "archKey": "qwen_qwen3_reranker_4b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "Qwen3-Reranker-4B",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen3-Reranker-4B (Qwen/Qwen3-Reranker-4B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=2560; 2,223,689 HF downloads).",
  "mechanisms": [
    "Qwen3ForCausalLM backbone (qwen3)",
    "36 layers with D=2560, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 36,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 9728,
    "vocab": 151669,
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
        "title": "36 layers / 32 heads (8 KV)",
        "detail": "D=2560 - Qwen3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3-Reranker-4B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-Reranker-4B Live Walkthrough",
    "focusSummary": "Traces Qwen3-Reranker-4B across Causal Dense LLM Decoder (36 layers, D=2560).",
    "stageNarrations": {}
  }
})
