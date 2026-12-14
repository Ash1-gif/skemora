import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen2.5-1.5B-Instruct",
  "archKey": "qwen_qwen2_5_1_5b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "Qwen2.5-1.5B-Instruct",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen2.5-1.5B-Instruct (Qwen/Qwen2.5-1.5B-Instruct) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=1536; 3,523,057 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "28 layers with D=1536, 12 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 1536,
    "layers": 28,
    "heads": 12,
    "kvHeads": 2,
    "intermediate": 8960,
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
        "title": "28 layers / 12 heads (2 KV)",
        "detail": "D=1536 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen2.5-1.5B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen2.5-1.5B-Instruct Live Walkthrough",
    "focusSummary": "Traces Qwen2.5-1.5B-Instruct across Causal Dense LLM Decoder (28 layers, D=1536).",
    "stageNarrations": {}
  }
})
