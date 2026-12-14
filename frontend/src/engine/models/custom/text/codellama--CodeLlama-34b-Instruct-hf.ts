import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "codellama/CodeLlama-34b-Instruct-hf",
  "archKey": "codellama_codellama_34b_instruct_hf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Code Llama 34B Instruct",
  "paperOrFamily": "codellama - Causal Dense LLM Decoder",
  "summary": "Code Llama 34B Instruct (codellama/CodeLlama-34b-Instruct-hf) implements Causal Dense LLM Decoder via LlamaForCausalLM (48 layers, D=8192; 19,192 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "48 layers with D=8192, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 48,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 22016,
    "vocab": 32000,
    "contextLength": 16384
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "16,384 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "48 layers / 64 heads (8 KV)",
        "detail": "D=8192 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Code Llama 34B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Code Llama 34B Instruct Live Walkthrough",
    "focusSummary": "Traces Code Llama 34B Instruct across Causal Dense LLM Decoder (48 layers, D=8192).",
    "stageNarrations": {}
  }
})
