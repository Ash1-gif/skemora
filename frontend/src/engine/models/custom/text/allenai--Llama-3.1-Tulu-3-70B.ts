import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/Llama-3.1-Tulu-3-70B",
  "archKey": "allenai_llama_3_1_tulu_3_70b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Tulu 3 70B",
  "paperOrFamily": "allenai - Causal Dense LLM Decoder",
  "summary": "Tulu 3 70B (allenai/Llama-3.1-Tulu-3-70B) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 1,554 HF downloads).",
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
    "vocab": 128264,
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
    "focusLabel": "Tulu 3 70B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Tulu 3 70B Live Walkthrough",
    "focusSummary": "Traces Tulu 3 70B across Causal Dense LLM Decoder (80 layers, D=8192).",
    "stageNarrations": {}
  }
})
