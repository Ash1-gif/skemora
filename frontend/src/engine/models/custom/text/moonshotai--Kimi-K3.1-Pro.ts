import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "moonshotai/Kimi-K3.1-Pro",
  "archKey": "moonshotai_kimi_k3_1_pro_arch",
  "family": "text",
  "subfamilyId": "text.causal_mla",
  "priority": "P2",
  "displayName": "Kimi K3.1-Pro",
  "paperOrFamily": "moonshotai - Multi-Head Latent Attention (MLA) MoE LLM",
  "summary": "Kimi K3.1-Pro (moonshotai/Kimi-K3.1-Pro) implements Multi-Head Latent Attention (MLA) MoE LLM via KimiK31ForConditionalGeneration (93 layers, D=7168; 162,313 HF downloads).",
  "mechanisms": [
    "KimiK31ForConditionalGeneration backbone (kimi_k31)",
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
        "detail": "D=7168 - KimiK31ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Kimi K3.1-Pro Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Kimi K3.1-Pro Live Walkthrough",
    "focusSummary": "Traces Kimi K3.1-Pro across Multi-Head Latent Attention (MLA) MoE LLM (93 layers, D=7168).",
    "stageNarrations": {}
  }
})
