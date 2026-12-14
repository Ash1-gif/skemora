import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "01-ai/Yi-Coder-9B-Chat",
  "archKey": "01_ai_yi_coder_9b_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Yi-Coder 9B",
  "paperOrFamily": "01-ai - Causal Dense LLM Decoder",
  "summary": "Yi-Coder 9B (01-ai/Yi-Coder-9B-Chat) implements Causal Dense LLM Decoder via LlamaForCausalLM (48 layers, D=4096; 11,206 HF downloads).",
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
    "contextLength": 131072
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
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
    "focusLabel": "Yi-Coder 9B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Yi-Coder 9B Live Walkthrough",
    "focusSummary": "Traces Yi-Coder 9B across Causal Dense LLM Decoder (48 layers, D=4096).",
    "stageNarrations": {}
  }
})
