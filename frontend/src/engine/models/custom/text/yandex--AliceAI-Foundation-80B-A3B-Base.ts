import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "yandex/AliceAI-Foundation-80B-A3B-Base",
  "archKey": "yandex_aliceai_foundation_80b_a3b_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "AliceAI-Foundation 80B-A3B-Base",
  "paperOrFamily": "yandex - Sparse Mixture-of-Experts LLM",
  "summary": "AliceAI-Foundation 80B-A3B-Base (yandex/AliceAI-Foundation-80B-A3B-Base) implements Sparse Mixture-of-Experts LLM via AliceAIForCausalLM (48 layers, D=2048; 2,078 HF downloads).",
  "mechanisms": [
    "AliceAIForCausalLM backbone (alice_ai)",
    "48 layers with D=2048, 16 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (10/512 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 48,
    "heads": 16,
    "kvHeads": 2,
    "vocab": 129024,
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
        "title": "48 layers / 16 heads (2 KV)",
        "detail": "D=2048 - AliceAIForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "AliceAI-Foundation 80B-A3B-Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "AliceAI-Foundation 80B-A3B-Base Live Walkthrough",
    "focusSummary": "Traces AliceAI-Foundation 80B-A3B-Base across Sparse Mixture-of-Experts LLM (48 layers, D=2048).",
    "stageNarrations": {}
  }
})
