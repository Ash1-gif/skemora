import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/Olmo-3-1125-32B",
  "archKey": "allenai_olmo_3_1125_32b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "OLMo 3 32B",
  "paperOrFamily": "allenai - Causal Dense LLM Decoder",
  "summary": "OLMo 3 32B (allenai/Olmo-3-1125-32B) implements Causal Dense LLM Decoder via Olmo3ForCausalLM (64 layers, D=5120; 33,565 HF downloads).",
  "mechanisms": [
    "Olmo3ForCausalLM backbone (olmo3)",
    "64 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 64,
    "heads": 40,
    "kvHeads": 8,
    "intermediate": 27648,
    "vocab": 100278,
    "contextLength": 65536
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "65,536 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "64 layers / 40 heads (8 KV)",
        "detail": "D=5120 - Olmo3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OLMo 3 32B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OLMo 3 32B Live Walkthrough",
    "focusSummary": "Traces OLMo 3 32B across Causal Dense LLM Decoder (64 layers, D=5120).",
    "stageNarrations": {}
  }
})
