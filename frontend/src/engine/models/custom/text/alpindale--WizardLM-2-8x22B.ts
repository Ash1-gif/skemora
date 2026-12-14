import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "alpindale/WizardLM-2-8x22B",
  "archKey": "alpindale_wizardlm_2_8x22b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P4",
  "displayName": "WizardLM-2 8x22B",
  "paperOrFamily": "alpindale - Sparse Mixture-of-Experts LLM",
  "summary": "WizardLM-2 8x22B (alpindale/WizardLM-2-8x22B) implements Sparse Mixture-of-Experts LLM via MixtralForCausalLM (56 layers, D=6144; 10,791 HF downloads).",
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
    "vocab": 32000,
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
    "focusLabel": "WizardLM-2 8x22B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "WizardLM-2 8x22B Live Walkthrough",
    "focusSummary": "Traces WizardLM-2 8x22B across Sparse Mixture-of-Experts LLM (56 layers, D=6144).",
    "stageNarrations": {}
  }
})
