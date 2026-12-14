import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zai-org/GLM-5",
  "archKey": "zai_org_glm_5_arch",
  "family": "text",
  "subfamilyId": "text.causal_mla",
  "priority": "P3",
  "displayName": "GLM-5 744B",
  "paperOrFamily": "zai-org - Multi-Head Latent Attention (MLA) MoE LLM",
  "summary": "GLM-5 744B (zai-org/GLM-5) implements Multi-Head Latent Attention (MLA) MoE LLM via GlmMoeDsaForCausalLM (78 layers, D=6144; 115,682 HF downloads).",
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
    "contextLength": 202752,
    "experts": 256,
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
        "title": "78 layers / 64 heads (64 KV)",
        "detail": "D=6144 - GlmMoeDsaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GLM-5 744B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GLM-5 744B Live Walkthrough",
    "focusSummary": "Traces GLM-5 744B across Multi-Head Latent Attention (MLA) MoE LLM (78 layers, D=6144).",
    "stageNarrations": {}
  }
})
