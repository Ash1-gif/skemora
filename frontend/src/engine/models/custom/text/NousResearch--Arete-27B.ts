import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "NousResearch/Arete-27B",
  "archKey": "nousresearch_arete_27b_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_linear_attention",
  "priority": "P3",
  "displayName": "Nous Research Arete 27B",
  "paperOrFamily": "NousResearch - Hybrid Linear Attention + Causal GQA",
  "summary": "Nous Research Arete 27B (NousResearch/Arete-27B) implements Hybrid Linear Attention + Causal GQA via Qwen3_5ForConditionalGeneration (64 layers, D=5120; 19,973 HF downloads).",
  "mechanisms": [
    "Qwen3_5ForConditionalGeneration backbone (qwen3_5)",
    "64 layers with D=5120, 24 heads",
    "Subfamily family grammar: Hybrid Linear Attention + Causal GQA"
  ],
  "traits": [
    "attn.gqa",
    "attn.gated_deltanet"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 64,
    "heads": 24,
    "kvHeads": 4,
    "intermediate": 17408,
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
        "title": "64 layers / 24 heads (4 KV)",
        "detail": "D=5120 - Qwen3_5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Nous Research Arete 27B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Nous Research Arete 27B Live Walkthrough",
    "focusSummary": "Traces Nous Research Arete 27B across Hybrid Linear Attention + Causal GQA (64 layers, D=5120).",
    "stageNarrations": {}
  }
})
