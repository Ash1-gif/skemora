import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Ministral-8B-Instruct-2410",
  "archKey": "mistralai_ministral_8b_instruct_2410_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "Ministral 8B",
  "paperOrFamily": "mistralai - Causal Dense LLM Decoder",
  "summary": "Ministral 8B (mistralai/Ministral-8B-Instruct-2410) implements Causal Dense LLM Decoder via MistralForCausalLM (36 layers, D=4096; 188,975 HF downloads).",
  "mechanisms": [
    "MistralForCausalLM backbone (mistral)",
    "36 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 36,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 12288,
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
        "title": "36 layers / 32 heads (8 KV)",
        "detail": "D=4096 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Ministral 8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Ministral 8B Live Walkthrough",
    "focusSummary": "Traces Ministral 8B across Causal Dense LLM Decoder (36 layers, D=4096).",
    "stageNarrations": {}
  }
})
