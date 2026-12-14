import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "moonshotai/Kimi-K3",
  "archKey": "moonshotai_kimi_k3_arch",
  "family": "text",
  "subfamilyId": "text.causal_mla",
  "priority": "P2",
  "displayName": "Kimi K3",
  "paperOrFamily": "moonshotai - Multi-Head Latent Attention (MLA) MoE LLM",
  "summary": "Kimi K3 (moonshotai/Kimi-K3) implements Multi-Head Latent Attention (MLA) MoE LLM via KimiK3ForConditionalGeneration (93 layers, D=7168; 362,350 HF downloads).",
  "mechanisms": [
    "KimiK3ForConditionalGeneration backbone (kimi_k3)",
    "93 layers with D=7168, 96 heads",
    "Subfamily family grammar: Multi-Head Latent Attention (MLA) MoE LLM",
    "Mixture-of-Experts routing (2/896 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 93,
    "heads": 96,
    "kvHeads": 96,
    "intermediate": 33792,
    "vocab": 163840,
    "contextLength": 1048576,
    "experts": 896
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
        "title": "93 layers / 96 heads (96 KV)",
        "detail": "D=7168 - KimiK3ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Kimi K3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Kimi K3 Live Walkthrough",
    "focusSummary": "Traces Kimi K3 across Multi-Head Latent Attention (MLA) MoE LLM (93 layers, D=7168).",
    "stageNarrations": {}
  }
})
