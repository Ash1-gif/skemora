import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/Phi-4-mini-instruct",
  "archKey": "microsoft_phi_4_mini_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Phi-4-mini (3.8B)",
  "paperOrFamily": "microsoft - Causal Dense LLM Decoder",
  "summary": "Phi-4-mini (3.8B) (microsoft/Phi-4-mini-instruct) implements Causal Dense LLM Decoder via Phi3ForCausalLM (32 layers, D=3072; 289,488 HF downloads).",
  "mechanisms": [
    "Phi3ForCausalLM backbone (phi3)",
    "32 layers with D=3072, 24 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 32,
    "heads": 24,
    "kvHeads": 8,
    "intermediate": 8192,
    "vocab": 200064,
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
        "title": "32 layers / 24 heads (8 KV)",
        "detail": "D=3072 - Phi3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Phi-4-mini (3.8B) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Phi-4-mini (3.8B) Live Walkthrough",
    "focusSummary": "Traces Phi-4-mini (3.8B) across Causal Dense LLM Decoder (32 layers, D=3072).",
    "stageNarrations": {}
  }
})
