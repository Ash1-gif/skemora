import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "unsloth/gpt-oss-20b-GGUF",
  "archKey": "unsloth_gpt_oss_20b_gguf_arch",
  "family": "text",
  "subfamilyId": "text.causal_moe",
  "priority": "P2",
  "displayName": "gpt-oss-20b-GGUF",
  "paperOrFamily": "unsloth - Sparse Mixture-of-Experts LLM",
  "summary": "gpt-oss-20b-GGUF (unsloth/gpt-oss-20b-GGUF) implements Sparse Mixture-of-Experts LLM via GptOssForCausalLM (24 layers, D=2880; 553,826 HF downloads).",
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
    "focusLabel": "gpt-oss-20b-GGUF Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "gpt-oss-20b-GGUF Live Walkthrough",
    "focusSummary": "Traces gpt-oss-20b-GGUF across Sparse Mixture-of-Experts LLM (24 layers, D=2880).",
    "stageNarrations": {}
  }
})
