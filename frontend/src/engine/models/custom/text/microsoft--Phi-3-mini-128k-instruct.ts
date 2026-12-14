import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/Phi-3-mini-128k-instruct",
  "archKey": "microsoft_phi_3_mini_128k_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Phi-3-mini-128k-instruct",
  "paperOrFamily": "microsoft - Causal Dense LLM Decoder",
  "summary": "Phi-3-mini-128k-instruct (microsoft/Phi-3-mini-128k-instruct) implements Causal Dense LLM Decoder via Phi3ForCausalLM (32 layers, D=3072; 148,400 HF downloads).",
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
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=3072 - Phi3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Phi-3-mini-128k-instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Phi-3-mini-128k-instruct Live Walkthrough",
    "focusSummary": "Traces Phi-3-mini-128k-instruct across Causal Dense LLM Decoder (32 layers, D=3072).",
    "stageNarrations": {}
  }
})
