import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ByteDance-Seed/Seed-OSS-36B-Instruct",
  "archKey": "bytedance_seed_seed_oss_36b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Seed-OSS-36B-Instruct",
  "paperOrFamily": "ByteDance-Seed - Causal Dense LLM Decoder",
  "summary": "Seed-OSS-36B-Instruct (ByteDance-Seed/Seed-OSS-36B-Instruct) implements Causal Dense LLM Decoder via SeedOssForCausalLM (64 layers, D=5120; 61,493 HF downloads).",
  "mechanisms": [
    "SeedOssForCausalLM backbone (seed_oss)",
    "64 layers with D=5120, 80 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 64,
    "heads": 80,
    "kvHeads": 8,
    "intermediate": 27648,
    "vocab": 155136,
    "contextLength": 524288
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
        "title": "64 layers / 80 heads (8 KV)",
        "detail": "D=5120 - SeedOssForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Seed-OSS-36B-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Seed-OSS-36B-Instruct Live Walkthrough",
    "focusSummary": "Traces Seed-OSS-36B-Instruct across Causal Dense LLM Decoder (64 layers, D=5120).",
    "stageNarrations": {}
  }
})
