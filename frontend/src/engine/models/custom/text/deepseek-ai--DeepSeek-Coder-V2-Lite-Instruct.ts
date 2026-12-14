import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-Coder-V2-Lite-Instruct",
  "archKey": "deepseek_ai_deepseek_coder_v2_lite_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_mla",
  "priority": "P3",
  "displayName": "DeepSeek-Coder-V2 Lite",
  "paperOrFamily": "deepseek-ai - Multi-Head Latent Attention (MLA) MoE LLM",
  "summary": "DeepSeek-Coder-V2 Lite (deepseek-ai/DeepSeek-Coder-V2-Lite-Instruct) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV2ForCausalLM (27 layers, D=2048; 64,891 HF downloads).",
  "mechanisms": [
    "DeepseekV2ForCausalLM backbone (deepseek_v2)",
    "27 layers with D=2048, 16 heads",
    "Subfamily family grammar: Multi-Head Latent Attention (MLA) MoE LLM",
    "Mixture-of-Experts routing (6/64 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 27,
    "heads": 16,
    "kvHeads": 16,
    "intermediate": 10944,
    "vocab": 102400,
    "contextLength": 163840,
    "experts": 64,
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
        "title": "27 layers / 16 heads (16 KV)",
        "detail": "D=2048 - DeepseekV2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek-Coder-V2 Lite Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-Coder-V2 Lite Live Walkthrough",
    "focusSummary": "Traces DeepSeek-Coder-V2 Lite across Multi-Head Latent Attention (MLA) MoE LLM (27 layers, D=2048).",
    "stageNarrations": {}
  }
})
