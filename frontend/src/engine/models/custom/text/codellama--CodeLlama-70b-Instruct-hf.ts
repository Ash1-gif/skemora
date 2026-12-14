import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "codellama/CodeLlama-70b-Instruct-hf",
  "archKey": "codellama_codellama_70b_instruct_hf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Code Llama 70B Instruct",
  "paperOrFamily": "codellama - Causal Dense LLM Decoder",
  "summary": "Code Llama 70B Instruct (codellama/CodeLlama-70b-Instruct-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 1,487 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "80 layers with D=8192, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 80,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 28672,
    "vocab": 32016,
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
        "title": "80 layers / 64 heads (8 KV)",
        "detail": "D=8192 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Code Llama 70B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Code Llama 70B Instruct Live Walkthrough",
    "focusSummary": "Traces Code Llama 70B Instruct across Causal Dense LLM Decoder (80 layers, D=8192).",
    "stageNarrations": {}
  }
})
