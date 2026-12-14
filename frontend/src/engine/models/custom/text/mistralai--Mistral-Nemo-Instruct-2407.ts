import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mistral-Nemo-Instruct-2407",
  "archKey": "mistralai_mistral_nemo_instruct_2407_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Mistral Nemo 12B",
  "paperOrFamily": "mistralai - Causal Dense LLM Decoder",
  "summary": "Mistral Nemo 12B (mistralai/Mistral-Nemo-Instruct-2407) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 61,547 HF downloads).",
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
    "intermediate": 14336,
    "vocab": 131072,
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
        "title": "40 layers / 32 heads (8 KV)",
        "detail": "D=5120 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Mistral Nemo 12B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mistral Nemo 12B Live Walkthrough",
    "focusSummary": "Traces Mistral Nemo 12B across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
