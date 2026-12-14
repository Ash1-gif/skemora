import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/deepseek-llm-67b-chat",
  "archKey": "deepseek_ai_deepseek_llm_67b_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "DeepSeek-LLM-67B",
  "paperOrFamily": "deepseek-ai - Causal Dense LLM Decoder",
  "summary": "DeepSeek-LLM-67B (deepseek-ai/deepseek-llm-67b-chat) implements Causal Dense LLM Decoder via LlamaForCausalLM (95 layers, D=8192; 1,704 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "95 layers with D=8192, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 95,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 22016,
    "vocab": 102400,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "95 layers / 64 heads (8 KV)",
        "detail": "D=8192 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek-LLM-67B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-LLM-67B Live Walkthrough",
    "focusSummary": "Traces DeepSeek-LLM-67B across Causal Dense LLM Decoder (95 layers, D=8192).",
    "stageNarrations": {}
  }
})
