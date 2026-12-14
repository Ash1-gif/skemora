import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "krutrim-ai-labs/Krutrim-2-instruct",
  "archKey": "krutrim_ai_labs_krutrim_2_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Krutrim 2",
  "paperOrFamily": "krutrim-ai-labs - Causal Dense LLM Decoder",
  "summary": "Krutrim 2 (krutrim-ai-labs/Krutrim-2-instruct) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 337 HF downloads).",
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
    "contextLength": 1024000
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,024,000 tokens"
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
    "focusLabel": "Krutrim 2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Krutrim 2 Live Walkthrough",
    "focusSummary": "Traces Krutrim 2 across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
