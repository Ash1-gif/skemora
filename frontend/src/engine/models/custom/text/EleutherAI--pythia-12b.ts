import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "EleutherAI/pythia-12b",
  "archKey": "eleutherai_pythia_12b_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P4",
  "displayName": "Pythia 12B",
  "paperOrFamily": "EleutherAI - Causal Parallel-Block LLM",
  "summary": "Pythia 12B (EleutherAI/pythia-12b) implements Causal Parallel-Block LLM via GPTNeoXForCausalLM (36 layers, D=5120; 8,627 HF downloads).",
  "mechanisms": [
    "GPTNeoXForCausalLM backbone (gpt_neox)",
    "36 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 36,
    "heads": 40,
    "intermediate": 20480,
    "vocab": 50688,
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
        "title": "36 layers / 40 heads",
        "detail": "D=5120 - GPTNeoXForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Pythia 12B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Pythia 12B Live Walkthrough",
    "focusSummary": "Traces Pythia 12B across Causal Parallel-Block LLM (36 layers, D=5120).",
    "stageNarrations": {}
  }
})
