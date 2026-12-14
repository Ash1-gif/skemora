import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ibm-granite/granite-3.3-8b-instruct",
  "archKey": "ibm_granite_granite_3_3_8b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "IBM Granite 3.3 8B",
  "paperOrFamily": "ibm-granite - Causal Dense LLM Decoder",
  "summary": "IBM Granite 3.3 8B (ibm-granite/granite-3.3-8b-instruct) implements Causal Dense LLM Decoder via GraniteForCausalLM (40 layers, D=4096; 38,788 HF downloads).",
  "mechanisms": [
    "GraniteForCausalLM backbone (granite)",
    "40 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 40,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 12800,
    "vocab": 49159,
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
        "title": "40 layers / 32 heads (8 KV)",
        "detail": "D=4096 - GraniteForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "IBM Granite 3.3 8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "IBM Granite 3.3 8B Live Walkthrough",
    "focusSummary": "Traces IBM Granite 3.3 8B across Causal Dense LLM Decoder (40 layers, D=4096).",
    "stageNarrations": {}
  }
})
