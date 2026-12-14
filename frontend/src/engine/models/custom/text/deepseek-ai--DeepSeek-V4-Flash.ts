import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-V4-Flash",
  "archKey": "deepseek_ai_deepseek_v4_flash_arch",
  "family": "text",
  "subfamilyId": "text.sparse_indexer_llm",
  "priority": "P2",
  "displayName": "DeepSeek V4-Flash",
  "paperOrFamily": "deepseek-ai - Sparse Indexer & Hyper-Connection LLM",
  "summary": "DeepSeek V4-Flash (deepseek-ai/DeepSeek-V4-Flash) implements Sparse Indexer & Hyper-Connection LLM via DeepseekV4ForCausalLM (43 layers, D=4096; 603,126 HF downloads).",
  "mechanisms": [
    "DeepseekV4ForCausalLM backbone (deepseek_v4)",
    "43 layers with D=4096, 64 heads",
    "Subfamily family grammar: Sparse Indexer & Hyper-Connection LLM",
    "Mixture-of-Experts routing (6/256 experts active)"
  ],
  "traits": [
    "attn.mqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 43,
    "heads": 64,
    "kvHeads": 1,
    "vocab": 129280,
    "contextLength": 1048576,
    "experts": 256,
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
        "title": "43 layers / 64 heads (1 KV)",
        "detail": "D=4096 - DeepseekV4ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek V4-Flash Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek V4-Flash Live Walkthrough",
    "focusSummary": "Traces DeepSeek V4-Flash across Sparse Indexer & Hyper-Connection LLM (43 layers, D=4096).",
    "stageNarrations": {}
  }
})
