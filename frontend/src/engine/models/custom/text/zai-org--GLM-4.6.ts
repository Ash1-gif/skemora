import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zai-org/GLM-4.6",
  "archKey": "zai_org_glm_4_6_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "GLM-4.6",
  "paperOrFamily": "zai-org - Sparse Mixture-of-Experts LLM",
  "summary": "GLM-4.6 (zai-org/GLM-4.6) implements Sparse Mixture-of-Experts LLM via Glm4MoeForCausalLM (92 layers, D=5120; 14,410 HF downloads).",
  "mechanisms": [
    "Glm4MoeForCausalLM backbone (glm4_moe)",
    "92 layers with D=5120, 96 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/160 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 92,
    "heads": 96,
    "kvHeads": 8,
    "intermediate": 12288,
    "vocab": 151552,
    "contextLength": 202752,
    "experts": 160,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "202,752 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "92 layers / 96 heads (8 KV)",
        "detail": "D=5120 - Glm4MoeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GLM-4.6 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GLM-4.6 Live Walkthrough",
    "focusSummary": "Traces GLM-4.6 across Sparse Mixture-of-Experts LLM (92 layers, D=5120).",
    "stageNarrations": {}
  }
})
