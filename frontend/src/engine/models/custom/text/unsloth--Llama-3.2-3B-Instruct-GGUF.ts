import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "unsloth/Llama-3.2-3B-Instruct-GGUF",
  "archKey": "unsloth_llama_3_2_3b_instruct_gguf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Llama-3.2-3B-Instruct-GGUF",
  "paperOrFamily": "unsloth - Causal Dense LLM Decoder",
  "summary": "Llama-3.2-3B-Instruct-GGUF (unsloth/Llama-3.2-3B-Instruct-GGUF) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=3072; 68,985 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "28 layers with D=3072, 24 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 28,
    "heads": 24,
    "kvHeads": 8,
    "intermediate": 8192,
    "vocab": 128256,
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
        "title": "28 layers / 24 heads (8 KV)",
        "detail": "D=3072 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Llama-3.2-3B-Instruct-GGUF Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama-3.2-3B-Instruct-GGUF Live Walkthrough",
    "focusSummary": "Traces Llama-3.2-3B-Instruct-GGUF across Causal Dense LLM Decoder (28 layers, D=3072).",
    "stageNarrations": {}
  }
})
