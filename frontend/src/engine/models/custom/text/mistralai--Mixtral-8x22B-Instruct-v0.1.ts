import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mixtral-8x22B-Instruct-v0.1",
  "archKey": "mistralai_mixtral_8x22b_instruct_v0_1_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Mixtral 8x22B Instruct",
  "paperOrFamily": "mistralai - Sparse Mixture-of-Experts LLM",
  "summary": "Mixtral 8x22B Instruct (mistralai/Mixtral-8x22B-Instruct-v0.1) implements Sparse Mixture-of-Experts LLM via MixtralForCausalLM (56 layers, D=6144; 30,565 HF downloads).",
  "mechanisms": [
    "MixtralForCausalLM backbone (mixtral)",
    "56 layers with D=6144, 48 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (2/8 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 56,
    "heads": 48,
    "kvHeads": 8,
    "intermediate": 16384,
    "vocab": 32768,
    "contextLength": 65536,
    "experts": 8,
    "activeExperts": 2
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "65,536 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "56 layers / 48 heads (8 KV)",
        "detail": "D=6144 - MixtralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Mixtral 8x22B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mixtral 8x22B Instruct Live Walkthrough",
    "focusSummary": "Traces Mixtral 8x22B Instruct across Sparse Mixture-of-Experts LLM (56 layers, D=6144).",
    "stageNarrations": {}
  }
})
