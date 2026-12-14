import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sarvamai/sarvam-105b",
  "archKey": "sarvamai_sarvam_105b_arch",
  "family": "text",
  "subfamilyId": "text.causal_mla",
  "priority": "P4",
  "displayName": "Sarvam 105B",
  "paperOrFamily": "sarvamai - Multi-Head Latent Attention (MLA) MoE LLM",
  "summary": "Sarvam 105B (sarvamai/sarvam-105b) implements Multi-Head Latent Attention (MLA) MoE LLM via SarvamMLAForCausalLM (32 layers, D=4096; 3,831 HF downloads).",
  "mechanisms": [
    "SarvamMLAForCausalLM backbone (sarvam_mla)",
    "32 layers with D=4096, 64 heads",
    "Subfamily family grammar: Multi-Head Latent Attention (MLA) MoE LLM",
    "Mixture-of-Experts routing (8/128 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 64,
    "intermediate": 16384,
    "vocab": 262144,
    "contextLength": 131072,
    "experts": 128,
    "activeExperts": 8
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
        "title": "32 layers / 64 heads",
        "detail": "D=4096 - SarvamMLAForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Sarvam 105B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Sarvam 105B Live Walkthrough",
    "focusSummary": "Traces Sarvam 105B across Multi-Head Latent Attention (MLA) MoE LLM (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
