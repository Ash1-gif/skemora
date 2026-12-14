import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-V2.5",
  "archKey": "deepseek_ai_deepseek_v2_5_arch",
  "family": "text",
  "subfamilyId": "text.causal_mla",
  "priority": "P4",
  "displayName": "DeepSeek-V2.5",
  "paperOrFamily": "deepseek-ai - Multi-Head Latent Attention (MLA) MoE LLM",
  "summary": "DeepSeek-V2.5 (deepseek-ai/DeepSeek-V2.5) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV2ForCausalLM (60 layers, D=5120; 2,350 HF downloads).",
  "mechanisms": [
    "DeepseekV2ForCausalLM backbone (deepseek_v2)",
    "60 layers with D=5120, 128 heads",
    "Subfamily family grammar: Multi-Head Latent Attention (MLA) MoE LLM",
    "Mixture-of-Experts routing (6/160 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 60,
    "heads": 128,
    "kvHeads": 128,
    "intermediate": 12288,
    "vocab": 102400,
    "contextLength": 163840,
    "experts": 160,
    "activeExperts": 6
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "163,840 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "60 layers / 128 heads (128 KV)",
        "detail": "D=5120 - DeepseekV2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek-V2.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-V2.5 Live Walkthrough",
    "focusSummary": "Traces DeepSeek-V2.5 across Multi-Head Latent Attention (MLA) MoE LLM (60 layers, D=5120).",
    "stageNarrations": {}
  }
})
