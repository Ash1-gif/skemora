import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/Llama-3.1-Nemotron-70B-Instruct-HF",
  "archKey": "nvidia_llama_3_1_nemotron_70b_instruct_hf_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Llama-3.1-Nemotron-70B",
  "paperOrFamily": "nvidia - Causal Dense LLM Decoder",
  "summary": "Llama-3.1-Nemotron-70B (nvidia/Llama-3.1-Nemotron-70B-Instruct-HF) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 11,342 HF downloads).",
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
        "title": "80 layers / 64 heads (8 KV)",
        "detail": "D=8192 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Llama-3.1-Nemotron-70B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama-3.1-Nemotron-70B Live Walkthrough",
    "focusSummary": "Traces Llama-3.1-Nemotron-70B across Causal Dense LLM Decoder (80 layers, D=8192).",
    "stageNarrations": {}
  }
})
