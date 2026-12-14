import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-V3.2",
  "archKey": "deepseek_ai_deepseek_v3_2_arch",
  "family": "text",
  "subfamilyId": "text.sparse_indexer_llm",
  "priority": "P0",
  "displayName": "DeepSeek V3.2",
  "paperOrFamily": "deepseek-ai - Sparse Indexer & Hyper-Connection LLM",
  "summary": "DeepSeek V3.2 (deepseek-ai/DeepSeek-V3.2) implements Sparse Indexer & Hyper-Connection LLM via DeepseekV32ForCausalLM (61 layers, D=7168; 15,001,246 HF downloads).",
  "mechanisms": [
    "DeepseekV32ForCausalLM backbone (deepseek_v32)",
    "61 layers with D=7168, 128 heads",
    "Subfamily family grammar: Sparse Indexer & Hyper-Connection LLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 61,
    "heads": 128,
    "kvHeads": 128,
    "intermediate": 18432,
    "vocab": 129280,
    "contextLength": 163840,
    "experts": 256,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "163,840 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "61 layers / 128 heads (128 KV)",
        "detail": "D=7168 - DeepseekV32ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek V3.2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek V3.2 Live Walkthrough",
    "focusSummary": "Traces DeepSeek V3.2 across Sparse Indexer & Hyper-Connection LLM (61 layers, D=7168).",
    "stageNarrations": {}
  }
})
