import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Nanbeige/Nanbeige4-3B-Base",
  "archKey": "nanbeige_nanbeige4_3b_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Nanbeige 4.1 3B",
  "paperOrFamily": "Nanbeige - Causal Dense LLM Decoder",
  "summary": "Nanbeige 4.1 3B (Nanbeige/Nanbeige4-3B-Base) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=2560; 1,057 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "32 layers with D=2560, 20 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 32,
    "heads": 20,
    "kvHeads": 4,
    "intermediate": 10496,
    "vocab": 166144,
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
        "title": "32 layers / 20 heads (4 KV)",
        "detail": "D=2560 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Nanbeige 4.1 3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Nanbeige 4.1 3B Live Walkthrough",
    "focusSummary": "Traces Nanbeige 4.1 3B across Causal Dense LLM Decoder (32 layers, D=2560).",
    "stageNarrations": {}
  }
})
