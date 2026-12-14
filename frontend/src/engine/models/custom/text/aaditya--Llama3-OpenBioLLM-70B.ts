import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "aaditya/Llama3-OpenBioLLM-70B",
  "archKey": "aaditya_llama3_openbiollm_70b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Llama3-OpenBioLLM-70B",
  "paperOrFamily": "aaditya - Causal Dense LLM Decoder",
  "summary": "Llama3-OpenBioLLM-70B (aaditya/Llama3-OpenBioLLM-70B) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 817 HF downloads).",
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
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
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
    "focusLabel": "Llama3-OpenBioLLM-70B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llama3-OpenBioLLM-70B Live Walkthrough",
    "focusSummary": "Traces Llama3-OpenBioLLM-70B across Causal Dense LLM Decoder (80 layers, D=8192).",
    "stageNarrations": {}
  }
})
