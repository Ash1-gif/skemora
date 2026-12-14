import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai/gpt-oss-20b",
  "archKey": "openai_gpt_oss_20b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P0",
  "displayName": "GPT-OSS 20B",
  "paperOrFamily": "openai - Sparse Mixture-of-Experts LLM",
  "summary": "GPT-OSS 20B (openai/gpt-oss-20b) implements Sparse Mixture-of-Experts LLM via GptOssForCausalLM (24 layers, D=2880; 5,505,292 HF downloads).",
  "mechanisms": [
    "GptOssForCausalLM backbone (gpt_oss)",
    "24 layers with D=2880, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (4/32 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2880,
    "layers": 24,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 2880,
    "vocab": 201088,
    "contextLength": 131072,
    "experts": 32,
    "activeExperts": 4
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
        "title": "24 layers / 64 heads (8 KV)",
        "detail": "D=2880 - GptOssForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GPT-OSS 20B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GPT-OSS 20B Live Walkthrough",
    "focusSummary": "Traces GPT-OSS 20B across Sparse Mixture-of-Experts LLM (24 layers, D=2880).",
    "stageNarrations": {}
  }
})
