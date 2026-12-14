import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/Orca-2-13b",
  "archKey": "microsoft_orca_2_13b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Orca 2 13B",
  "paperOrFamily": "microsoft - Causal Dense LLM Decoder",
  "summary": "Orca 2 13B (microsoft/Orca-2-13b) implements Causal Dense LLM Decoder via LlamaForCausalLM (40 layers, D=5120; 1,138 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "40 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 40,
    "heads": 40,
    "kvHeads": 40,
    "intermediate": 13824,
    "vocab": 32003,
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
        "title": "40 layers / 40 heads (40 KV)",
        "detail": "D=5120 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Orca 2 13B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Orca 2 13B Live Walkthrough",
    "focusSummary": "Traces Orca 2 13B across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
