import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "OVHaiLLM/Olala-v1.0-mini-7A1B",
  "archKey": "ovhaillm_olala_v1_0_mini_7a1b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "Olala v1.0 Mini 7A1B",
  "paperOrFamily": "OVHaiLLM - Sparse Mixture-of-Experts LLM",
  "summary": "Olala v1.0 Mini 7A1B (OVHaiLLM/Olala-v1.0-mini-7A1B) implements Sparse Mixture-of-Experts LLM via OlalaForCausalLM (36 layers, D=1536; 69,504 HF downloads).",
  "mechanisms": [
    "OlalaForCausalLM backbone (olala)",
    "36 layers with D=1536, 48 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (6/256 experts active)"
  ],
  "traits": [
    "attn.mha",
    "norm.qk_norm",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 1536,
    "layers": 36,
    "heads": 48,
    "intermediate": 3840,
    "vocab": 151936,
    "contextLength": 100000,
    "experts": 256,
    "activeExperts": 6
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "100,000 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "36 layers / 48 heads",
        "detail": "D=1536 - OlalaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Olala v1.0 Mini 7A1B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Olala v1.0 Mini 7A1B Live Walkthrough",
    "focusSummary": "Traces Olala v1.0 Mini 7A1B across Sparse Mixture-of-Experts LLM (36 layers, D=1536).",
    "stageNarrations": {}
  }
})
