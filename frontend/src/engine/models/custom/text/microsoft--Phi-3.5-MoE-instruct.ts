import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/Phi-3.5-MoE-instruct",
  "archKey": "microsoft_phi_3_5_moe_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Phi-3.5 MoE",
  "paperOrFamily": "microsoft - Sparse Mixture-of-Experts LLM",
  "summary": "Phi-3.5 MoE (microsoft/Phi-3.5-MoE-instruct) implements Sparse Mixture-of-Experts LLM via PhiMoEForCausalLM (32 layers, D=4096; 21,210 HF downloads).",
  "mechanisms": [
    "PhiMoEForCausalLM backbone (phimoe)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (2/16 experts active)"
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
    "intermediate": 6400,
    "vocab": 32064,
    "contextLength": 131072,
    "experts": 16,
    "activeExperts": 2
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - PhiMoEForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Phi-3.5 MoE Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Phi-3.5 MoE Live Walkthrough",
    "focusSummary": "Traces Phi-3.5 MoE across Sparse Mixture-of-Experts LLM (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
