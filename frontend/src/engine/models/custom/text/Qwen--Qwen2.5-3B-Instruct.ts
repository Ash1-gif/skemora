import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2.5-3B-Instruct",
  "archKey": "qwen_qwen2_5_3b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "Qwen2.5-3B-Instruct",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen2.5-3B-Instruct (Qwen/Qwen2.5-3B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (36 layers, D=2048; 2,148,076 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "36 layers with D=2048, 16 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 36,
    "heads": 16,
    "kvHeads": 2,
    "intermediate": 11008,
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
        "title": "36 layers / 16 heads (2 KV)",
        "detail": "D=2048 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen2.5-3B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2.5-3B-Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen2.5-3B-Instruct across Causal Dense LLM Decoder (36 layers, D=2048).",
    "stageNarrations": {}
  }
})
