import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ornith-ai/Ornith-1.5-35B-A3B",
  "archKey": "ornith_ai_ornith_1_5_35b_a3b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P2",
  "displayName": "Ornith 1.5 35B-A3B",
  "paperOrFamily": "ornith-ai - Sparse Mixture-of-Experts LLM",
  "summary": "Ornith 1.5 35B-A3B (ornith-ai/Ornith-1.5-35B-A3B) implements Sparse Mixture-of-Experts LLM via Qwen3_5MoeForConditionalGeneration (40 layers, D=2048; 360,564 HF downloads).",
  "mechanisms": [
    "Qwen3_5MoeForConditionalGeneration backbone (qwen3_5_moe)",
    "40 layers with D=2048, 16 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 40,
    "heads": 16,
    "kvHeads": 2,
    "intermediate": 4304,
    "vocab": 248320,
    "contextLength": 262144,
    "experts": 256,
    "activeExperts": 8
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
        "title": "40 layers / 16 heads (2 KV)",
        "detail": "D=2048 - Qwen3_5MoeForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Ornith 1.5 35B-A3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Ornith 1.5 35B-A3B Live Walkthrough",
    "focusSummary": "Traces Ornith 1.5 35B-A3B across Sparse Mixture-of-Experts LLM (40 layers, D=2048).",
    "stageNarrations": {}
  }
})
