import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zeroentropy/zerank-2",
  "archKey": "zeroentropy_zerank_2_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "ZeroEntropy zerank-2-reranker",
  "paperOrFamily": "zeroentropy - Causal Dense LLM Decoder",
  "summary": "ZeroEntropy zerank-2-reranker (zeroentropy/zerank-2) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=2560; 5,263 HF downloads).",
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
        "title": "36 layers / 32 heads (8 KV)",
        "detail": "D=2560 - Qwen3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ZeroEntropy zerank-2-reranker Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ZeroEntropy zerank-2-reranker Live Walkthrough",
    "focusSummary": "Traces ZeroEntropy zerank-2-reranker across Causal Dense LLM Decoder (36 layers, D=2560).",
    "stageNarrations": {}
  }
})
