import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "NousResearch/Hermes-3-Llama-3.1-70B",
  "archKey": "nousresearch_hermes_3_llama_3_1_70b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Hermes 3 Llama 3.1 70B",
  "paperOrFamily": "NousResearch - Causal Dense LLM Decoder",
  "summary": "Hermes 3 Llama 3.1 70B (NousResearch/Hermes-3-Llama-3.1-70B) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 2,669 HF downloads).",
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
    "focusLabel": "Hermes 3 Llama 3.1 70B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Hermes 3 Llama 3.1 70B Live Walkthrough",
    "focusSummary": "Traces Hermes 3 Llama 3.1 70B across Causal Dense LLM Decoder (80 layers, D=8192).",
    "stageNarrations": {}
  }
})
