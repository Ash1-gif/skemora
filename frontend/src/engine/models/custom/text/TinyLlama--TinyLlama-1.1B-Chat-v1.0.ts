import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "TinyLlama/TinyLlama-1.1B-Chat-v1.0",
  "archKey": "tinyllama_tinyllama_1_1b_chat_v1_0_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "TinyLlama 1.1B",
  "paperOrFamily": "TinyLlama - Causal Dense LLM Decoder",
  "summary": "TinyLlama 1.1B (TinyLlama/TinyLlama-1.1B-Chat-v1.0) implements Causal Dense LLM Decoder via LlamaForCausalLM (22 layers, D=2048; 896,468 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "22 layers with D=2048, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 22,
    "heads": 32,
    "kvHeads": 4,
    "intermediate": 5632,
    "vocab": 32000,
    "contextLength": 2048
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "2,048 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "22 layers / 32 heads (4 KV)",
        "detail": "D=2048 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "TinyLlama 1.1B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "TinyLlama 1.1B Live Walkthrough",
    "focusSummary": "Traces TinyLlama 1.1B across Causal Dense LLM Decoder (22 layers, D=2048).",
    "stageNarrations": {}
  }
})
