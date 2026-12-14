import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-Reranker-0.6B",
  "archKey": "qwen_qwen3_reranker_0_6b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "Qwen3 Reranker 0.6B",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen3 Reranker 0.6B (Qwen/Qwen3-Reranker-0.6B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (28 layers, D=1024; 1,119,160 HF downloads).",
  "mechanisms": [
    "Qwen3ForCausalLM backbone (qwen3)",
    "28 layers with D=1024, 16 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 28,
    "heads": 16,
    "kvHeads": 8,
    "intermediate": 3072,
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
        "title": "28 layers / 16 heads (8 KV)",
        "detail": "D=1024 - Qwen3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3 Reranker 0.6B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3 Reranker 0.6B Live Walkthrough",
    "focusSummary": "Traces Qwen3 Reranker 0.6B across Causal Dense LLM Decoder (28 layers, D=1024).",
    "stageNarrations": {}
  }
})
