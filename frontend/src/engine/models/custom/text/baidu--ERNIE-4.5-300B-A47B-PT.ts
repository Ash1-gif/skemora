import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "baidu/ERNIE-4.5-300B-A47B-PT",
  "archKey": "baidu_ernie_4_5_300b_a47b_pt_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "ERNIE 4.5",
  "paperOrFamily": "baidu - Sparse Mixture-of-Experts LLM",
  "summary": "ERNIE 4.5 (baidu/ERNIE-4.5-300B-A47B-PT) implements Sparse Mixture-of-Experts LLM via Ernie4_5_MoeForCausalLM (54 layers, D=8192; 3,035 HF downloads).",
  "mechanisms": [
    "Ernie4_5_MoeForCausalLM backbone (ernie4_5_moe)",
    "54 layers with D=8192, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (2/64 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 54,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 28672,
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
        "title": "54 layers / 64 heads (8 KV)",
        "detail": "D=8192 - Ernie4_5_MoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ERNIE 4.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ERNIE 4.5 Live Walkthrough",
    "focusSummary": "Traces ERNIE 4.5 across Sparse Mixture-of-Experts LLM (54 layers, D=8192).",
    "stageNarrations": {}
  }
})
