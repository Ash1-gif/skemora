import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "baidu/ERNIE-4.5-21B-A3B-PT",
  "archKey": "baidu_ernie_4_5_21b_a3b_pt_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "ERNIE-4.5-21B-A3B-PT",
  "paperOrFamily": "baidu - Sparse Mixture-of-Experts LLM",
  "summary": "ERNIE-4.5-21B-A3B-PT (baidu/ERNIE-4.5-21B-A3B-PT) implements Sparse Mixture-of-Experts LLM via Ernie4_5_MoeForCausalLM (28 layers, D=2560; 25,245 HF downloads).",
  "mechanisms": [
    "Ernie4_5_MoeForCausalLM backbone (ernie4_5_moe)",
    "28 layers with D=2560, 20 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (2/64 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 28,
    "heads": 20,
    "kvHeads": 4,
    "intermediate": 12288,
    "vocab": 103424,
    "contextLength": 131072,
    "experts": 64
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 20 heads (4 KV)",
        "detail": "D=2560 - Ernie4_5_MoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ERNIE-4.5-21B-A3B-PT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ERNIE-4.5-21B-A3B-PT Live Walkthrough",
    "focusSummary": "Traces ERNIE-4.5-21B-A3B-PT across Sparse Mixture-of-Experts LLM (28 layers, D=2560).",
    "stageNarrations": {}
  }
})
