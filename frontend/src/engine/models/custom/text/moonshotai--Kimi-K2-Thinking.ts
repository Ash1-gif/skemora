import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "moonshotai/Kimi-K2-Thinking",
  "archKey": "moonshotai_kimi_k2_thinking_arch",
  "family": "text",
  "subfamilyId": "text.causal_mla",
  "priority": "P3",
  "displayName": "Kimi-K2-Thinking",
  "paperOrFamily": "moonshotai - Multi-Head Latent Attention (MLA) MoE LLM",
  "summary": "Kimi-K2-Thinking (moonshotai/Kimi-K2-Thinking) implements Multi-Head Latent Attention (MLA) MoE LLM via DeepseekV3ForCausalLM (61 layers, D=7168; 54,929 HF downloads).",
  "mechanisms": [
    "DeepseekV3ForCausalLM backbone (kimi_k2)",
    "61 layers with D=7168, 64 heads",
    "Subfamily family grammar: Multi-Head Latent Attention (MLA) MoE LLM",
    "Mixture-of-Experts routing (8/384 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 61,
    "heads": 64,
    "kvHeads": 64,
    "intermediate": 18432,
    "vocab": 163840,
    "contextLength": 262144,
    "experts": 384,
    "activeExperts": 8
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
        "title": "61 layers / 64 heads (64 KV)",
        "detail": "D=7168 - DeepseekV3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Kimi-K2-Thinking Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Kimi-K2-Thinking Live Walkthrough",
    "focusSummary": "Traces Kimi-K2-Thinking across Multi-Head Latent Attention (MLA) MoE LLM (61 layers, D=7168).",
    "stageNarrations": {}
  }
})
