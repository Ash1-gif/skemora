import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "thinkingmachines/Inkling-2-Small",
  "archKey": "thinkingmachines_inkling_2_small_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_linear_attention",
  "priority": "P2",
  "displayName": "Inkling 2 Small",
  "paperOrFamily": "thinkingmachines - Hybrid Linear Attention + Causal GQA",
  "summary": "Inkling 2 Small (thinkingmachines/Inkling-2-Small) implements Hybrid Linear Attention + Causal GQA via Inkling2ForConditionalGeneration (48 layers, D=4608; 238,404 HF downloads).",
  "mechanisms": [
    "Inkling2ForConditionalGeneration backbone (inkling2)",
    "48 layers with D=4608, 48 heads",
    "Subfamily family grammar: Hybrid Linear Attention + Causal GQA",
    "Mixture-of-Experts routing (8/384 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed",
    "attn.gated_deltanet"
  ],
  "defaultDims": {
    "hidden": 4608,
    "layers": 48,
    "heads": 48,
    "kvHeads": 8,
    "intermediate": 2304,
    "vocab": 201024,
    "contextLength": 1048576,
    "experts": 384,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,048,576 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "48 layers / 48 heads (8 KV)",
        "detail": "D=4608 - Inkling2ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Inkling 2 Small Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Inkling 2 Small Live Walkthrough",
    "focusSummary": "Traces Inkling 2 Small across Hybrid Linear Attention + Causal GQA (48 layers, D=4608).",
    "stageNarrations": {}
  }
})
