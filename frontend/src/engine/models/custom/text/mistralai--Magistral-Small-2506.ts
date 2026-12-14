import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Magistral-Small-2506",
  "archKey": "mistralai_magistral_small_2506_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Magistral-Small-2506",
  "paperOrFamily": "mistralai - Causal Dense LLM Decoder",
  "summary": "Magistral-Small-2506 (mistralai/Magistral-Small-2506) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 4,168 HF downloads).",
  "mechanisms": [
    "MistralForCausalLM backbone (mistral)",
    "40 layers with D=5120, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 40,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 32768,
    "vocab": 131072,
    "contextLength": 40960
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "40,960 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "40 layers / 32 heads (8 KV)",
        "detail": "D=5120 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Magistral-Small-2506 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Magistral-Small-2506 Live Walkthrough",
    "focusSummary": "Traces Magistral-Small-2506 across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
