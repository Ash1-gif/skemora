import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mistral-7B-Instruct-v0.2",
  "archKey": "mistralai_mistral_7b_instruct_v0_2_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P1",
  "displayName": "Mistral-7B-Instruct-v0.2",
  "paperOrFamily": "mistralai - Causal Dense LLM Decoder",
  "summary": "Mistral-7B-Instruct-v0.2 (mistralai/Mistral-7B-Instruct-v0.2) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 854,788 HF downloads).",
  "mechanisms": [
    "MistralForCausalLM backbone (mistral)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 32000,
    "contextLength": 32768
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "32,768 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Mistral-7B-Instruct-v0.2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mistral-7B-Instruct-v0.2 Live Walkthrough",
    "focusSummary": "Traces Mistral-7B-Instruct-v0.2 across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
