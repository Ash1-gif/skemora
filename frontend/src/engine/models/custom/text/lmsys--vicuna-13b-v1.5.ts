import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "lmsys/vicuna-13b-v1.5",
  "archKey": "lmsys_vicuna_13b_v1_5_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Vicuna 13B",
  "paperOrFamily": "lmsys - Causal Dense LLM Decoder",
  "summary": "Vicuna 13B (lmsys/vicuna-13b-v1.5) implements Causal Dense LLM Decoder via LlamaForCausalLM (40 layers, D=5120; 6,430 HF downloads).",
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
    "vocab": 32000,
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
    "focusLabel": "Vicuna 13B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Vicuna 13B Live Walkthrough",
    "focusSummary": "Traces Vicuna 13B across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
