import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-Reranker-8B",
  "archKey": "qwen_qwen3_reranker_8b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Qwen3-Reranker-8B",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen3-Reranker-8B (Qwen/Qwen3-Reranker-8B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=4096; 57,596 HF downloads).",
  "mechanisms": [
    "Qwen3ForCausalLM backbone (qwen3)",
    "36 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 36,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 12288,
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
        "detail": "D=4096 - Qwen3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3-Reranker-8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-Reranker-8B Live Walkthrough",
    "focusSummary": "Traces Qwen3-Reranker-8B across Causal Dense LLM Decoder (36 layers, D=4096).",
    "stageNarrations": {}
  }
})
