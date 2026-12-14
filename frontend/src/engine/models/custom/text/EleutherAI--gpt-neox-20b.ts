import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "EleutherAI/gpt-neox-20b",
  "archKey": "eleutherai_gpt_neox_20b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P2",
  "displayName": "GPT-NeoX-20B",
  "paperOrFamily": "EleutherAI - Causal Parallel-Block LLM",
  "summary": "GPT-NeoX-20B (EleutherAI/gpt-neox-20b) implements Causal Parallel-Block LLM via GPTNeoXForCausalLM (44 layers, D=6144; 221,688 HF downloads).",
  "mechanisms": [
    "GPTNeoXForCausalLM backbone (gpt_neox)",
    "44 layers with D=6144, 64 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 44,
    "heads": 64,
    "intermediate": 24576,
    "vocab": 50432,
    "contextLength": 2048
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "2,048 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "44 layers / 64 heads",
        "detail": "D=6144 - GPTNeoXForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GPT-NeoX-20B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GPT-NeoX-20B Live Walkthrough",
    "focusSummary": "Traces GPT-NeoX-20B across Causal Parallel-Block LLM (44 layers, D=6144).",
    "stageNarrations": {}
  }
})
