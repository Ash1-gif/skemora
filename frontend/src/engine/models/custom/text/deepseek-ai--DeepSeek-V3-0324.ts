import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-V3-0324",
  "archKey": "deepseek_ai_deepseek_v3_0324_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "DeepSeek-V3-0324",
  "paperOrFamily": "deepseek-ai - Sparse Mixture-of-Experts LLM",
  "summary": "DeepSeek-V3-0324 (deepseek-ai/DeepSeek-V3-0324) implements Sparse Mixture-of-Experts LLM via DeepseekV3ForCausalLM (61 layers, D=7168; 115,412 HF downloads).",
  "mechanisms": [
    "DeepseekV3ForCausalLM backbone (deepseek_v3)",
    "61 layers with D=7168, 128 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 61,
    "heads": 128,
    "kvHeads": 128,
    "intermediate": 18432,
    "vocab": 129280,
    "contextLength": 163840,
    "experts": 256,
    "activeExperts": 8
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
        "title": "61 layers / 128 heads (128 KV)",
        "detail": "D=7168 - DeepseekV3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek-V3-0324 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-V3-0324 Live Walkthrough",
    "focusSummary": "Traces DeepSeek-V3-0324 across Sparse Mixture-of-Experts LLM (61 layers, D=7168).",
    "stageNarrations": {}
  }
})
