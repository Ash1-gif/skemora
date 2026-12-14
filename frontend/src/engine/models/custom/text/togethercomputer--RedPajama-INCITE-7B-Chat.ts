import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "togethercomputer/RedPajama-INCITE-7B-Chat",
  "archKey": "togethercomputer_redpajama_incite_7b_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P5",
  "displayName": "RedPajama-INCITE 7B",
  "paperOrFamily": "togethercomputer - Causal Parallel-Block LLM",
  "summary": "RedPajama-INCITE 7B (togethercomputer/RedPajama-INCITE-7B-Chat) implements Causal Parallel-Block LLM via GPTNeoXForCausalLM (32 layers, D=4096; 771 HF downloads).",
  "mechanisms": [
    "GPTNeoXForCausalLM backbone (gpt_neox)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "intermediate": 16384,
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
        "title": "32 layers / 32 heads",
        "detail": "D=4096 - GPTNeoXForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "RedPajama-INCITE 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "RedPajama-INCITE 7B Live Walkthrough",
    "focusSummary": "Traces RedPajama-INCITE 7B across Causal Parallel-Block LLM (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
