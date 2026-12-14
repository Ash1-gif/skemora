import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "EleutherAI/pythia-410m",
  "archKey": "eleutherai_pythia_410m_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P2",
  "displayName": "pythia-410m",
  "paperOrFamily": "EleutherAI - Causal Parallel-Block LLM",
  "summary": "pythia-410m (EleutherAI/pythia-410m) implements Causal Parallel-Block LLM via GPTNeoXForCausalLM (24 layers, D=1024; 142,236 HF downloads).",
  "mechanisms": [
    "GPTNeoXForCausalLM backbone (gpt_neox)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 50304,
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - GPTNeoXForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "pythia-410m Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "pythia-410m Live Walkthrough",
    "focusSummary": "Traces pythia-410m across Causal Parallel-Block LLM (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
