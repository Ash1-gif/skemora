import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ibm-granite/granite-3.0-8b-instruct",
  "archKey": "ibm_granite_granite_3_0_8b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "granite-3.0-8b-instruct",
  "paperOrFamily": "ibm-granite - Causal Dense LLM Decoder",
  "summary": "granite-3.0-8b-instruct (ibm-granite/granite-3.0-8b-instruct) implements Causal Dense LLM Decoder via GraniteForCausalLM (40 layers, D=4096; 11,443 HF downloads).",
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
    "vocab": 49155,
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
        "title": "40 layers / 32 heads (8 KV)",
        "detail": "D=4096 - GraniteForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "granite-3.0-8b-instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "granite-3.0-8b-instruct Live Walkthrough",
    "focusSummary": "Traces granite-3.0-8b-instruct across Causal Dense LLM Decoder (40 layers, D=4096).",
    "stageNarrations": {}
  }
})
