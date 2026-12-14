import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2.5-14B-Instruct",
  "archKey": "qwen_qwen2_5_14b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Qwen2.5-14B-Instruct",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen2.5-14B-Instruct (Qwen/Qwen2.5-14B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (48 layers, D=5120; 329,201 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "48 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 48,
    "heads": 40,
    "kvHeads": 8,
    "intermediate": 13824,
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
        "title": "48 layers / 40 heads (8 KV)",
        "detail": "D=5120 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen2.5-14B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2.5-14B-Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen2.5-14B-Instruct across Causal Dense LLM Decoder (48 layers, D=5120).",
    "stageNarrations": {}
  }
})
