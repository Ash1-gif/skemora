import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-V4-Pro",
  "archKey": "deepseek_ai_deepseek_v4_pro_arch",
  "family": "text",
  "subfamilyId": "text.sparse_indexer_llm",
  "priority": "P2",
  "displayName": "DeepSeek V4-Pro",
  "paperOrFamily": "deepseek-ai - Sparse Indexer & Hyper-Connection LLM",
  "summary": "DeepSeek V4-Pro (deepseek-ai/DeepSeek-V4-Pro) implements Sparse Indexer & Hyper-Connection LLM via DeepseekV4ForCausalLM (61 layers, D=7168; 178,150 HF downloads).",
  "mechanisms": [
    "DeepseekV4ForCausalLM backbone (deepseek_v4)",
    "61 layers with D=7168, 128 heads",
    "Subfamily family grammar: Sparse Indexer & Hyper-Connection LLM",
    "Mixture-of-Experts routing (6/384 experts active)"
  ],
  "traits": [
    "attn.mqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 61,
    "heads": 128,
    "kvHeads": 1,
    "vocab": 129280,
    "contextLength": 1048576,
    "experts": 384,
    "activeExperts": 6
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
        "title": "61 layers / 128 heads (1 KV)",
        "detail": "D=7168 - DeepseekV4ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek V4-Pro Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek V4-Pro Live Walkthrough",
    "focusSummary": "Traces DeepSeek V4-Pro across Sparse Indexer & Hyper-Connection LLM (61 layers, D=7168).",
    "stageNarrations": {}
  }
})
