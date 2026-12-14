import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2.5-Coder-3B",
  "archKey": "qwen_qwen2_5_coder_3b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "VibeThinker-3B",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "VibeThinker-3B (Qwen/Qwen2.5-Coder-3B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (36 layers, D=2048; 15,394 HF downloads).",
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
    "focusLabel": "VibeThinker-3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "VibeThinker-3B Live Walkthrough",
    "focusSummary": "Traces VibeThinker-3B across Causal Dense LLM Decoder (36 layers, D=2048).",
    "stageNarrations": {}
  }
})
