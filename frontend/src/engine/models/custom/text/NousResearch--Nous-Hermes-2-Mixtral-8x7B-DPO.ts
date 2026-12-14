import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "NousResearch/Nous-Hermes-2-Mixtral-8x7B-DPO",
  "archKey": "nousresearch_nous_hermes_2_mixtral_8x7b_dpo_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Nous-Hermes-2-Mixtral-8x7B-DPO",
  "paperOrFamily": "NousResearch - Sparse Mixture-of-Experts LLM",
  "summary": "Nous-Hermes-2-Mixtral-8x7B-DPO (NousResearch/Nous-Hermes-2-Mixtral-8x7B-DPO) implements Sparse Mixture-of-Experts LLM via MixtralForCausalLM (32 layers, D=4096; 74,413 HF downloads).",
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
    "vocab": 32002,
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
    "focusLabel": "Nous-Hermes-2-Mixtral-8x7B-DPO Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Nous-Hermes-2-Mixtral-8x7B-DPO Live Walkthrough",
    "focusSummary": "Traces Nous-Hermes-2-Mixtral-8x7B-DPO across Sparse Mixture-of-Experts LLM (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
