import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3.5-0.8B",
  "archKey": "qwen_qwen3_5_0_8b_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_linear_attention",
  "priority": "P1",
  "displayName": "Qwen3.5-0.8B",
  "paperOrFamily": "Qwen - Hybrid Linear Attention + Causal GQA",
  "summary": "Qwen3.5-0.8B (Qwen/Qwen3.5-0.8B) implements Hybrid Linear Attention + Causal GQA via Qwen3_5ForConditionalGeneration (24 layers, D=1024; 1,769,781 HF downloads).",
  "mechanisms": [
    "Qwen3_5ForConditionalGeneration backbone (qwen3_5)",
    "24 layers with D=1024, 8 heads",
    "Subfamily family grammar: Hybrid Linear Attention + Causal GQA"
  ],
  "traits": [
    "attn.gqa",
    "attn.gated_deltanet"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 8,
    "kvHeads": 2,
    "intermediate": 3584,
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
        "title": "24 layers / 8 heads (2 KV)",
        "detail": "D=1024 - Qwen3_5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3.5-0.8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3.5-0.8B Live Walkthrough",
    "focusSummary": "Traces Qwen3.5-0.8B across Hybrid Linear Attention + Causal GQA (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
