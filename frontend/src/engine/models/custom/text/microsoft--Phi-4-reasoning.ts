import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/Phi-4-reasoning",
  "archKey": "microsoft_phi_4_reasoning_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Phi-4-reasoning",
  "paperOrFamily": "microsoft - Causal Dense LLM Decoder",
  "summary": "Phi-4-reasoning (microsoft/Phi-4-reasoning) implements Causal Dense LLM Decoder via Phi3ForCausalLM (40 layers, D=5120; 22,909 HF downloads).",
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
    "vocab": 100352,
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
        "title": "40 layers / 40 heads (10 KV)",
        "detail": "D=5120 - Phi3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Phi-4-reasoning Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Phi-4-reasoning Live Walkthrough",
    "focusSummary": "Traces Phi-4-reasoning across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
