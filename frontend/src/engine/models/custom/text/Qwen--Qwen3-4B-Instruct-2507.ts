import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-4B-Instruct-2507",
  "archKey": "qwen_qwen3_4b_instruct_2507_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P0",
  "displayName": "Qwen3-4B-Instruct-2507",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen3-4B-Instruct-2507 (Qwen/Qwen3-4B-Instruct-2507) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=2560; 16,865,576 HF downloads).",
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
    "contextLength": 262144
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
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
    "focusLabel": "Qwen3-4B-Instruct-2507 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-4B-Instruct-2507 Live Walkthrough",
    "focusSummary": "Traces Qwen3-4B-Instruct-2507 across Causal Dense LLM Decoder (36 layers, D=2560).",
    "stageNarrations": {}
  }
})
