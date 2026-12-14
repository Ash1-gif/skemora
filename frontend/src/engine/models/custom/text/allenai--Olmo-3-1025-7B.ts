import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/Olmo-3-1025-7B",
  "archKey": "allenai_olmo_3_1025_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "OLMo 3 7B",
  "paperOrFamily": "allenai - Causal Dense LLM Decoder",
  "summary": "OLMo 3 7B (allenai/Olmo-3-1025-7B) implements Causal Dense LLM Decoder via Olmo3ForCausalLM (32 layers, D=4096; 109,923 HF downloads).",
  "mechanisms": [
    "Olmo3ForCausalLM backbone (olmo3)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 11008,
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
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=4096 - Olmo3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OLMo 3 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OLMo 3 7B Live Walkthrough",
    "focusSummary": "Traces OLMo 3 7B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
