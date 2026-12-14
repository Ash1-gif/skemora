import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zai-org/GLM-5.3",
  "archKey": "zai_org_glm_5_3_arch",
  "family": "text",
  "subfamilyId": "text.causal_mla",
  "priority": "P2",
  "displayName": "GLM-5.3",
  "paperOrFamily": "zai-org - Multi-Head Latent Attention (MLA) MoE LLM",
  "summary": "GLM-5.3 (zai-org/GLM-5.3) implements Multi-Head Latent Attention (MLA) MoE LLM via GlmMoeDsaForCausalLM (78 layers, D=6144; 581,740 HF downloads).",
  "mechanisms": [
    "GlmMoeDsaForCausalLM backbone (glm_moe_dsa)",
    "78 layers with D=6144, 64 heads",
    "Subfamily family grammar: Multi-Head Latent Attention (MLA) MoE LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 78,
    "heads": 64,
    "kvHeads": 64,
    "intermediate": 12288,
    "vocab": 154880,
    "contextLength": 1048576,
    "experts": 256,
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
        "title": "78 layers / 64 heads (64 KV)",
        "detail": "D=6144 - GlmMoeDsaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GLM-5.3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GLM-5.3 Live Walkthrough",
    "focusSummary": "Traces GLM-5.3 across Multi-Head Latent Attention (MLA) MoE LLM (78 layers, D=6144).",
    "stageNarrations": {}
  }
})
