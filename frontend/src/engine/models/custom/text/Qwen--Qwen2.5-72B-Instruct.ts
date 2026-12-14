import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2.5-72B-Instruct",
  "archKey": "qwen_qwen2_5_72b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Qwen2.5-72B-Instruct",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen2.5-72B-Instruct (Qwen/Qwen2.5-72B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (80 layers, D=8192; 166,099 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "80 layers with D=8192, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 80,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 29568,
    "vocab": 152064,
    "contextLength": 32768
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "32,768 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "80 layers / 64 heads (8 KV)",
        "detail": "D=8192 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen2.5-72B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2.5-72B-Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen2.5-72B-Instruct across Causal Dense LLM Decoder (80 layers, D=8192).",
    "stageNarrations": {}
  }
})
