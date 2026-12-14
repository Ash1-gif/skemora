import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "01-ai/Yi-1.5-34B-Chat",
  "archKey": "01_ai_yi_1_5_34b_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Yi-1.5-34B",
  "paperOrFamily": "01-ai - Causal Dense LLM Decoder",
  "summary": "Yi-1.5-34B (01-ai/Yi-1.5-34B-Chat) implements Causal Dense LLM Decoder via LlamaForCausalLM (60 layers, D=7168; 17,547 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "60 layers with D=7168, 56 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 60,
    "heads": 56,
    "kvHeads": 8,
    "intermediate": 20480,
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
        "title": "60 layers / 56 heads (8 KV)",
        "detail": "D=7168 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Yi-1.5-34B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Yi-1.5-34B Live Walkthrough",
    "focusSummary": "Traces Yi-1.5-34B across Causal Dense LLM Decoder (60 layers, D=7168).",
    "stageNarrations": {}
  }
})
