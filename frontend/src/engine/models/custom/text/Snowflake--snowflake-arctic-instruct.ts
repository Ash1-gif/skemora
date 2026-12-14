import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Snowflake/snowflake-arctic-instruct",
  "archKey": "snowflake_snowflake_arctic_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "Snowflake Arctic",
  "paperOrFamily": "Snowflake - Sparse Mixture-of-Experts LLM",
  "summary": "Snowflake Arctic (Snowflake/snowflake-arctic-instruct) implements Sparse Mixture-of-Experts LLM via ArcticForCausalLM (35 layers, D=7168; 2,584 HF downloads).",
  "mechanisms": [
    "ArcticForCausalLM backbone (arctic)",
    "35 layers with D=7168, 56 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (2/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 35,
    "heads": 56,
    "kvHeads": 8,
    "intermediate": 4864,
    "vocab": 32000,
    "contextLength": 4096,
    "experts": 128,
    "activeExperts": 2
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "35 layers / 56 heads (8 KV)",
        "detail": "D=7168 - ArcticForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Snowflake Arctic Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Snowflake Arctic Live Walkthrough",
    "focusSummary": "Traces Snowflake Arctic across Sparse Mixture-of-Experts LLM (35 layers, D=7168).",
    "stageNarrations": {}
  }
})
