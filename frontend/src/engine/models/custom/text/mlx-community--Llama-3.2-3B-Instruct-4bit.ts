import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mlx-community/Llama-3.2-3B-Instruct-4bit",
  "archKey": "mlx_community_llama_3_2_3b_instruct_4bit_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Llama-3.2-3B-Instruct-4bit",
  "paperOrFamily": "mlx-community - Causal Dense LLM Decoder",
  "summary": "Llama-3.2-3B-Instruct-4bit (mlx-community/Llama-3.2-3B-Instruct-4bit) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=3072; 23,469 HF downloads).",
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
    "focusLabel": "Llama-3.2-3B-Instruct-4bit Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama-3.2-3B-Instruct-4bit Live Walkthrough",
    "focusSummary": "Traces Llama-3.2-3B-Instruct-4bit across Causal Dense LLM Decoder (28 layers, D=3072).",
    "stageNarrations": {}
  }
})
