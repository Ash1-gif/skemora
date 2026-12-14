import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tencent/Hunyuan-A13B-Instruct",
  "archKey": "tencent_hunyuan_a13b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Hunyuan-A13B-Instruct",
  "paperOrFamily": "tencent - Sparse Mixture-of-Experts LLM",
  "summary": "Hunyuan-A13B-Instruct (tencent/Hunyuan-A13B-Instruct) implements Sparse Mixture-of-Experts LLM via HunYuanMoEV1ForCausalLM (32 layers, D=4096; 95,684 HF downloads).",
  "mechanisms": [
    "HunYuanMoEV1ForCausalLM backbone (hunyuan_v1_moe)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (2/64 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 3072,
    "vocab": 128167,
    "contextLength": 32768,
    "experts": 64
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "32,768 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - HunYuanMoEV1ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Hunyuan-A13B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Hunyuan-A13B-Instruct Live Walkthrough",
    "focusSummary": "Traces Hunyuan-A13B-Instruct across Sparse Mixture-of-Experts LLM (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
