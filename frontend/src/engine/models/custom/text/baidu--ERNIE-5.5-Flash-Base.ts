import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "baidu/ERNIE-5.5-Flash-Base",
  "archKey": "baidu_ernie_5_5_flash_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "ERNIE 5.5 Flash Base",
  "paperOrFamily": "baidu - Sparse Mixture-of-Experts LLM",
  "summary": "ERNIE 5.5 Flash Base (baidu/ERNIE-5.5-Flash-Base) implements Sparse Mixture-of-Experts LLM via Ernie5_5_MoeForCausalLM (43 layers, D=4096; 6,376 HF downloads).",
  "mechanisms": [
    "Ernie5_5_MoeForCausalLM backbone (ernie5_5_moe)",
    "43 layers with D=4096, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (10/512 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 43,
    "heads": 64,
    "kvHeads": 1,
    "intermediate": 14336,
    "vocab": 201216,
    "contextLength": 1048576,
    "experts": 512,
    "activeExperts": 10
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
        "title": "43 layers / 64 heads (1 KV)",
        "detail": "D=4096 - Ernie5_5_MoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ERNIE 5.5 Flash Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ERNIE 5.5 Flash Base Live Walkthrough",
    "focusSummary": "Traces ERNIE 5.5 Flash Base across Sparse Mixture-of-Experts LLM (43 layers, D=4096).",
    "stageNarrations": {}
  }
})
