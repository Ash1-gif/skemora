import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2.5-0.5B-Instruct",
  "archKey": "qwen_qwen2_5_0_5b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "Qwen2.5-0.5B-Instruct",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen2.5-0.5B-Instruct (Qwen/Qwen2.5-0.5B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (24 layers, D=896; 3,396,934 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "24 layers with D=896, 14 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 896,
    "layers": 24,
    "heads": 14,
    "kvHeads": 2,
    "intermediate": 4864,
    "vocab": 151936,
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
        "title": "24 layers / 14 heads (2 KV)",
        "detail": "D=896 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen2.5-0.5B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2.5-0.5B-Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen2.5-0.5B-Instruct across Causal Dense LLM Decoder (24 layers, D=896).",
    "stageNarrations": {}
  }
})
