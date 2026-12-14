import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceH4/zephyr-7b-beta",
  "archKey": "huggingfaceh4_zephyr_7b_beta_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Zephyr-7B-Beta",
  "paperOrFamily": "HuggingFaceH4 - Causal Dense LLM Decoder",
  "summary": "Zephyr-7B-Beta (HuggingFaceH4/zephyr-7b-beta) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 50,956 HF downloads).",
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
    "vocab": 32000,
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
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Zephyr-7B-Beta Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Zephyr-7B-Beta Live Walkthrough",
    "focusSummary": "Traces Zephyr-7B-Beta across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
