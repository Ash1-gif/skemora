import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2-7B-Instruct",
  "archKey": "qwen_qwen2_7b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Qwen2-7B-Instruct",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen2-7B-Instruct (Qwen/Qwen2-7B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 187,500 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "28 layers with D=3584, 28 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3584,
    "layers": 28,
    "heads": 28,
    "kvHeads": 4,
    "intermediate": 18944,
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
        "title": "28 layers / 28 heads (4 KV)",
        "detail": "D=3584 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen2-7B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2-7B-Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen2-7B-Instruct across Causal Dense LLM Decoder (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
