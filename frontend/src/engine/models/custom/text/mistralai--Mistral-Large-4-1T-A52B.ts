import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mistral-Large-4-1T-A52B",
  "archKey": "mistralai_mistral_large_4_1t_a52b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P2",
  "displayName": "Mistral Large 4",
  "paperOrFamily": "mistralai - Sparse Mixture-of-Experts LLM",
  "summary": "Mistral Large 4 (mistralai/Mistral-Large-4-1T-A52B) implements Sparse Mixture-of-Experts LLM via MistralLarge4ForConditionalGeneration (72 layers, D=6144; 331,422 HF downloads).",
  "mechanisms": [
    "MistralLarge4ForConditionalGeneration backbone (mistral_large4)",
    "72 layers with D=6144, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (4/128 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 72,
    "heads": 64,
    "kvHeads": 64,
    "intermediate": 24576,
    "vocab": 204800,
    "contextLength": 1048576,
    "experts": 128,
    "activeExperts": 4,
    "resolution": "1540x1540"
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "1540x1540"
      }
    ],
    "rightCallouts": [
      {
        "title": "72 layers / 64 heads (64 KV)",
        "detail": "D=6144 - MistralLarge4ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Mistral Large 4 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mistral Large 4 Live Walkthrough",
    "focusSummary": "Traces Mistral Large 4 across Sparse Mixture-of-Experts LLM (72 layers, D=6144).",
    "stageNarrations": {}
  }
})
