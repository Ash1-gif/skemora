import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3.5-4B",
  "archKey": "qwen_qwen3_5_4b_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_linear_attention",
  "priority": "P1",
  "displayName": "DR-Tulu2 4B",
  "paperOrFamily": "Qwen - Hybrid Linear Attention + Causal GQA",
  "summary": "DR-Tulu2 4B (Qwen/Qwen3.5-4B) implements Hybrid Linear Attention + Causal GQA via Qwen3_5ForConditionalGeneration (32 layers, D=2560; 3,458,573 HF downloads).",
  "mechanisms": [
    "Qwen3_5ForConditionalGeneration backbone (qwen3_5)",
    "32 layers with D=2560, 16 heads",
    "Subfamily family grammar: Hybrid Linear Attention + Causal GQA"
  ],
  "traits": [
    "attn.gqa",
    "attn.gated_deltanet"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 32,
    "heads": 16,
    "kvHeads": 4,
    "intermediate": 9216,
    "vocab": 248320,
    "contextLength": 262144
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 16 heads (4 KV)",
        "detail": "D=2560 - Qwen3_5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DR-Tulu2 4B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DR-Tulu2 4B Live Walkthrough",
    "focusSummary": "Traces DR-Tulu2 4B across Hybrid Linear Attention + Causal GQA (32 layers, D=2560).",
    "stageNarrations": {}
  }
})
