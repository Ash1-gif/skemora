import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "XiaomiMiMo/MiMo-V2.6-Flash-RL",
  "archKey": "xiaomimimo_mimo_v2_6_flash_rl_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Xiaomi MiMo-V2.6-Flash-RL 309B",
  "paperOrFamily": "XiaomiMiMo - Sparse Mixture-of-Experts LLM",
  "summary": "Xiaomi MiMo-V2.6-Flash-RL 309B (XiaomiMiMo/MiMo-V2.6-Flash-RL) implements Sparse Mixture-of-Experts LLM via MiMoV2ForCausalLM (48 layers, D=4096; 46,512 HF downloads).",
  "mechanisms": [
    "MiMoV2ForCausalLM backbone (mimo_v2)",
    "48 layers with D=4096, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 48,
    "heads": 64,
    "kvHeads": 4,
    "intermediate": 16384,
    "vocab": 152576,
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
        "title": "48 layers / 64 heads (4 KV)",
        "detail": "D=4096 - MiMoV2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Xiaomi MiMo-V2.6-Flash-RL 309B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Xiaomi MiMo-V2.6-Flash-RL 309B Live Walkthrough",
    "focusSummary": "Traces Xiaomi MiMo-V2.6-Flash-RL 309B across Sparse Mixture-of-Experts LLM (48 layers, D=4096).",
    "stageNarrations": {}
  }
})
