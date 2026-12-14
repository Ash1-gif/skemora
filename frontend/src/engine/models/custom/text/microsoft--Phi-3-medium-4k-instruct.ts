import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/Phi-3-medium-4k-instruct",
  "archKey": "microsoft_phi_3_medium_4k_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Phi-3-medium-4k-instruct",
  "paperOrFamily": "microsoft - Causal Dense LLM Decoder",
  "summary": "Phi-3-medium-4k-instruct (microsoft/Phi-3-medium-4k-instruct) implements Causal Dense LLM Decoder via Phi3ForCausalLM (40 layers, D=5120; 13,650 HF downloads).",
  "mechanisms": [
    "Phi3ForCausalLM backbone (phi3)",
    "40 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 40,
    "heads": 40,
    "kvHeads": 10,
    "intermediate": 17920,
    "vocab": 32064,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "40 layers / 40 heads (10 KV)",
        "detail": "D=5120 - Phi3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Phi-3-medium-4k-instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Phi-3-medium-4k-instruct Live Walkthrough",
    "focusSummary": "Traces Phi-3-medium-4k-instruct across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
