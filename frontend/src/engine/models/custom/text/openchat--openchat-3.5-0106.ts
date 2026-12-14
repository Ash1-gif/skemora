import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openchat/openchat-3.5-0106",
  "archKey": "openchat_openchat_3_5_0106_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "OpenChat 3.5",
  "paperOrFamily": "openchat - Causal Dense LLM Decoder",
  "summary": "OpenChat 3.5 (openchat/openchat-3.5-0106) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 11,101 HF downloads).",
  "mechanisms": [
    "MistralForCausalLM backbone (mistral)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 32002,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OpenChat 3.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OpenChat 3.5 Live Walkthrough",
    "focusSummary": "Traces OpenChat 3.5 across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
