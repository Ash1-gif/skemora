import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "EleutherAI/gpt-j-6b",
  "archKey": "eleutherai_gpt_j_6b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P3",
  "displayName": "GPT-J 6B",
  "paperOrFamily": "EleutherAI - Causal Parallel-Block LLM",
  "summary": "GPT-J 6B (EleutherAI/gpt-j-6b) implements Causal Parallel-Block LLM via GPTJForCausalLM (28 layers, D=4096; 81,676 HF downloads).",
  "mechanisms": [
    "GPTJForCausalLM backbone (gptj)",
    "28 layers with D=4096, 16 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 28,
    "heads": 16,
    "vocab": 50400,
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
        "title": "28 layers / 16 heads",
        "detail": "D=4096 - GPTJForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GPT-J 6B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GPT-J 6B Live Walkthrough",
    "focusSummary": "Traces GPT-J 6B across Causal Parallel-Block LLM (28 layers, D=4096).",
    "stageNarrations": {}
  }
})
