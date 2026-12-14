import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mixtral-8x7B-Instruct-v0.1",
  "archKey": "mistralai_mixtral_8x7b_instruct_v0_1_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P2",
  "displayName": "Mixtral 8x7B Instruct",
  "paperOrFamily": "mistralai - Sparse Mixture-of-Experts LLM",
  "summary": "Mixtral 8x7B Instruct (mistralai/Mixtral-8x7B-Instruct-v0.1) implements Sparse Mixture-of-Experts LLM via MixtralForCausalLM (32 layers, D=4096; 290,119 HF downloads).",
  "mechanisms": [
    "MixtralForCausalLM backbone (mixtral)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (2/8 experts active)"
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
    "intermediate": 14336,
    "vocab": 32000,
    "contextLength": 32768,
    "experts": 8,
    "activeExperts": 2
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
        "detail": "D=4096 - MixtralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Mixtral 8x7B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mixtral 8x7B Instruct Live Walkthrough",
    "focusSummary": "Traces Mixtral 8x7B Instruct across Sparse Mixture-of-Experts LLM (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
