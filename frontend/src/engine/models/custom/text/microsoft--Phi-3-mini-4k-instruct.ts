import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/Phi-3-mini-4k-instruct",
  "archKey": "microsoft_phi_3_mini_4k_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Phi-3 Mini 4K",
  "paperOrFamily": "microsoft - Causal Dense LLM Decoder",
  "summary": "Phi-3 Mini 4K (microsoft/Phi-3-mini-4k-instruct) implements Causal Dense LLM Decoder via Phi3ForCausalLM (32 layers, D=3072; 279,277 HF downloads).",
  "mechanisms": [
    "Phi3ForCausalLM backbone (phi3)",
    "32 layers with D=3072, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 8192,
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
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=3072 - Phi3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Phi-3 Mini 4K Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Phi-3 Mini 4K Live Walkthrough",
    "focusSummary": "Traces Phi-3 Mini 4K across Causal Dense LLM Decoder (32 layers, D=3072).",
    "stageNarrations": {}
  }
})
