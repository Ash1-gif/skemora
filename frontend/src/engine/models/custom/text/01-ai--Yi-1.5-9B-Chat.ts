import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "01-ai/Yi-1.5-9B-Chat",
  "archKey": "01_ai_yi_1_5_9b_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Yi-1.5-9B-Chat",
  "paperOrFamily": "01-ai - Causal Dense LLM Decoder",
  "summary": "Yi-1.5-9B-Chat (01-ai/Yi-1.5-9B-Chat) implements Causal Dense LLM Decoder via LlamaForCausalLM (48 layers, D=4096; 16,981 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "48 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 48,
    "heads": 32,
    "kvHeads": 4,
    "intermediate": 11008,
    "vocab": 64000,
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
        "title": "48 layers / 32 heads (4 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Yi-1.5-9B-Chat Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Yi-1.5-9B-Chat Live Walkthrough",
    "focusSummary": "Traces Yi-1.5-9B-Chat across Causal Dense LLM Decoder (48 layers, D=4096).",
    "stageNarrations": {}
  }
})
