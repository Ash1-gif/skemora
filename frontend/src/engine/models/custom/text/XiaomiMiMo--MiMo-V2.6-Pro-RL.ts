import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "XiaomiMiMo/MiMo-V2.6-Pro-RL",
  "archKey": "xiaomimimo_mimo_v2_6_pro_rl_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Xiaomi MiMo-V2.6-Pro-RL 1.02T",
  "paperOrFamily": "XiaomiMiMo - Sparse Mixture-of-Experts LLM",
  "summary": "Xiaomi MiMo-V2.6-Pro-RL 1.02T (XiaomiMiMo/MiMo-V2.6-Pro-RL) implements Sparse Mixture-of-Experts LLM via MiMoV2ForCausalLM (70 layers, D=6144; 35,086 HF downloads).",
  "mechanisms": [
    "MiMoV2ForCausalLM backbone (mimo_v2)",
    "70 layers with D=6144, 128 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/384 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 70,
    "heads": 128,
    "kvHeads": 8,
    "intermediate": 16384,
    "vocab": 152576,
    "contextLength": 1048576,
    "experts": 384,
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
        "title": "70 layers / 128 heads (8 KV)",
        "detail": "D=6144 - MiMoV2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Xiaomi MiMo-V2.6-Pro-RL 1.02T Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Xiaomi MiMo-V2.6-Pro-RL 1.02T Live Walkthrough",
    "focusSummary": "Traces Xiaomi MiMo-V2.6-Pro-RL 1.02T across Sparse Mixture-of-Experts LLM (70 layers, D=6144).",
    "stageNarrations": {}
  }
})
