import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "EleutherAI/pythia-70m",
  "archKey": "eleutherai_pythia_70m_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P2",
  "displayName": "pythia-70m",
  "paperOrFamily": "EleutherAI - Causal Parallel-Block LLM",
  "summary": "pythia-70m (EleutherAI/pythia-70m) implements Causal Parallel-Block LLM via GPTNeoXForCausalLM (6 layers, D=512; 293,682 HF downloads).",
  "mechanisms": [
    "GPTNeoXForCausalLM backbone (gpt_neox)",
    "6 layers with D=512, 8 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 512,
    "layers": 6,
    "heads": 8,
    "intermediate": 2048,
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
        "title": "6 layers / 8 heads",
        "detail": "D=512 - GPTNeoXForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "pythia-70m Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "pythia-70m Live Walkthrough",
    "focusSummary": "Traces pythia-70m across Causal Parallel-Block LLM (6 layers, D=512).",
    "stageNarrations": {}
  }
})
