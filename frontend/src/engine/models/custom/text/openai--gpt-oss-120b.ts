import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai/gpt-oss-120b",
  "archKey": "openai_gpt_oss_120b_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P1",
  "displayName": "GPT-OSS 120B",
  "paperOrFamily": "openai - Sparse Mixture-of-Experts LLM",
  "summary": "GPT-OSS 120B (openai/gpt-oss-120b) implements Sparse Mixture-of-Experts LLM via GptOssForCausalLM (36 layers, D=2880; 1,804,174 HF downloads).",
  "mechanisms": [
    "GptOssForCausalLM backbone (gpt_oss)",
    "36 layers with D=2880, 64 heads",
    "Subfamily family grammar: Sparse Mixture-of-Experts LLM",
    "Mixture-of-Experts routing (4/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 2880,
    "layers": 36,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 2880,
    "vocab": 201088,
    "contextLength": 131072,
    "experts": 128,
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
        "title": "36 layers / 64 heads (8 KV)",
        "detail": "D=2880 - GptOssForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GPT-OSS 120B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GPT-OSS 120B Live Walkthrough",
    "focusSummary": "Traces GPT-OSS 120B across Sparse Mixture-of-Experts LLM (36 layers, D=2880).",
    "stageNarrations": {}
  }
})
