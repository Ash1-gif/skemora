import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tiiuae/Falcon3-10B-Instruct",
  "archKey": "tiiuae_falcon3_10b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Falcon 3 10B",
  "paperOrFamily": "tiiuae - Causal Dense LLM Decoder",
  "summary": "Falcon 3 10B (tiiuae/Falcon3-10B-Instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (40 layers, D=3072; 8,297 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "40 layers with D=3072, 12 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 40,
    "heads": 12,
    "kvHeads": 4,
    "intermediate": 23040,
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
        "title": "40 layers / 12 heads (4 KV)",
        "detail": "D=3072 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Falcon 3 10B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Falcon 3 10B Live Walkthrough",
    "focusSummary": "Traces Falcon 3 10B across Causal Dense LLM Decoder (40 layers, D=3072).",
    "stageNarrations": {}
  }
})
