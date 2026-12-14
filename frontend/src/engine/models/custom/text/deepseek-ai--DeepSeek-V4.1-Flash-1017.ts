import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-V4.1-Flash-1017",
  "archKey": "deepseek_ai_deepseek_v4_1_flash_1017_arch",
  "family": "text",
  "subfamilyId": "text.causal_mla",
  "priority": "P2",
  "displayName": "DeepSeek V4.1 Flash",
  "paperOrFamily": "deepseek-ai - Multi-Head Latent Attention (MLA) MoE LLM",
  "summary": "DeepSeek V4.1 Flash (deepseek-ai/DeepSeek-V4.1-Flash-1017) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV41ForCausalLM (40 layers, D=5120; 508,849 HF downloads).",
  "mechanisms": [
    "DeepseekV41ForCausalLM backbone (deepseek_v41)",
    "40 layers with D=5120, 64 heads",
    "Subfamily family grammar: Multi-Head Latent Attention (MLA) MoE LLM",
    "Mixture-of-Experts routing (6/384 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 40,
    "heads": 64,
    "kvHeads": 1,
    "intermediate": 2816,
    "vocab": 129280,
    "contextLength": 1048576,
    "experts": 384,
    "activeExperts": 6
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
        "title": "40 layers / 64 heads (1 KV)",
        "detail": "D=5120 - DeepseekV41ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek V4.1 Flash Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek V4.1 Flash Live Walkthrough",
    "focusSummary": "Traces DeepSeek V4.1 Flash across Multi-Head Latent Attention (MLA) MoE LLM (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
