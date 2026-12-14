import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sarvamai/sarvam-m",
  "archKey": "sarvamai_sarvam_m_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Sarvam-M",
  "paperOrFamily": "sarvamai - Causal Dense LLM Decoder",
  "summary": "Sarvam-M (sarvamai/sarvam-m) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 4,463 HF downloads).",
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
    "intermediate": 32768,
    "vocab": 131072,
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
        "title": "40 layers / 32 heads (8 KV)",
        "detail": "D=5120 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Sarvam-M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Sarvam-M Live Walkthrough",
    "focusSummary": "Traces Sarvam-M across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
