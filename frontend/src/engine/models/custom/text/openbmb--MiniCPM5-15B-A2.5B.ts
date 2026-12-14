import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openbmb/MiniCPM5-15B-A2.5B",
  "archKey": "openbmb_minicpm5_15b_a2_5b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P3",
  "displayName": "MiniCPM5-15B-A2.5B",
  "paperOrFamily": "openbmb - Sparse Mixture-of-Experts LLM",
  "summary": "MiniCPM5-15B-A2.5B (openbmb/MiniCPM5-15B-A2.5B) implements Sparse Mixture-of-Experts LLM via MiniCPM5MoEForCausalLM (28 layers, D=2048; 48,561 HF downloads).",
  "mechanisms": [
    "MiniCPM5MoEForCausalLM backbone (minicpm5_moe)",
    "28 layers with D=2048, 32 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (16/160 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 28,
    "heads": 32,
    "kvHeads": 2,
    "intermediate": 8192,
    "vocab": 130560,
    "contextLength": 524288,
    "experts": 160,
    "activeExperts": 16
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "524,288 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 32 heads (2 KV)",
        "detail": "D=2048 - MiniCPM5MoEForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MiniCPM5-15B-A2.5B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MiniCPM5-15B-A2.5B Live Walkthrough",
    "focusSummary": "Traces MiniCPM5-15B-A2.5B across Sparse Mixture-of-Experts LLM (28 layers, D=2048).",
    "stageNarrations": {}
  }
})
