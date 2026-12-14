import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3.8-Flash-Next",
  "archKey": "qwen_qwen3_8_flash_next_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_linear_attention",
  "priority": "P2",
  "displayName": "Qwen3.8-Flash-Next 125B-A6B",
  "paperOrFamily": "Qwen - Hybrid Linear Attention + Causal GQA",
  "summary": "Qwen3.8-Flash-Next 125B-A6B (Qwen/Qwen3.8-Flash-Next) implements Hybrid Linear Attention + Causal GQA via Qwen4ExpForConditionalGeneration (48 layers, D=2560; 410,732 HF downloads).",
  "mechanisms": [
    "Qwen4ExpForConditionalGeneration backbone (qwen4_exp)",
    "48 layers with D=2560, 24 heads",
    "Subfamily family grammar: Hybrid Linear Attention + Causal GQA",
    "Mixture-of-Experts routing (10/512 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed",
    "attn.gated_deltanet"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 48,
    "heads": 24,
    "kvHeads": 2,
    "intermediate": 4304,
    "vocab": 248320,
    "contextLength": 262144,
    "experts": 512,
    "activeExperts": 10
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
        "title": "48 layers / 24 heads (2 KV)",
        "detail": "D=2560 - Qwen4ExpForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen3.8-Flash-Next 125B-A6B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen3.8-Flash-Next 125B-A6B Live Walkthrough",
    "focusSummary": "Traces Qwen3.8-Flash-Next 125B-A6B across Hybrid Linear Attention + Causal GQA (48 layers, D=2560).",
    "stageNarrations": {}
  }
})
