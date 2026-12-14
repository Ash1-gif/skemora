import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mistral-Small-24B-Instruct-2501",
  "archKey": "mistralai_mistral_small_24b_instruct_2501_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Mistral Small 24B Instruct",
  "paperOrFamily": "mistralai - Causal Dense LLM Decoder",
  "summary": "Mistral Small 24B Instruct (mistralai/Mistral-Small-24B-Instruct-2501) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 77,965 HF downloads).",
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
        "title": "40 layers / 32 heads (8 KV)",
        "detail": "D=5120 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Mistral Small 24B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mistral Small 24B Instruct Live Walkthrough",
    "focusSummary": "Traces Mistral Small 24B Instruct across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
