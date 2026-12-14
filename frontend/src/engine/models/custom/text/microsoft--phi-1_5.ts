import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/phi-1_5",
  "archKey": "microsoft_phi_1_5_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P3",
  "displayName": "Phi-1.5",
  "paperOrFamily": "microsoft - Causal Parallel-Block LLM",
  "summary": "Phi-1.5 (microsoft/phi-1_5) implements Causal Parallel-Block LLM via PhiForCausalLM (24 layers, D=2048; 72,958 HF downloads).",
  "mechanisms": [
    "PhiForCausalLM backbone (phi)",
    "24 layers with D=2048, 32 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 24,
    "heads": 32,
    "intermediate": 8192,
    "vocab": 51200,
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
        "title": "24 layers / 32 heads",
        "detail": "D=2048 - PhiForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Phi-1.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Phi-1.5 Live Walkthrough",
    "focusSummary": "Traces Phi-1.5 across Causal Parallel-Block LLM (24 layers, D=2048).",
    "stageNarrations": {}
  }
})
