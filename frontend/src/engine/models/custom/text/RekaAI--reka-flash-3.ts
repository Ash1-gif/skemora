import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "RekaAI/reka-flash-3",
  "archKey": "rekaai_reka_flash_3_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Reka Flash",
  "paperOrFamily": "RekaAI - Causal Dense LLM Decoder",
  "summary": "Reka Flash (RekaAI/reka-flash-3) implements Causal Dense LLM Decoder via LlamaForCausalLM (44 layers, D=6144; 1,560 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "44 layers with D=6144, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 44,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 19648,
    "vocab": 100352,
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
        "title": "44 layers / 64 heads (8 KV)",
        "detail": "D=6144 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Reka Flash Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Reka Flash Live Walkthrough",
    "focusSummary": "Traces Reka Flash across Causal Dense LLM Decoder (44 layers, D=6144).",
    "stageNarrations": {}
  }
})
