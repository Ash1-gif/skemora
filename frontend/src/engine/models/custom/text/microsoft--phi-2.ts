import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/phi-2",
  "archKey": "microsoft_phi_2_arch",
  "family": "text",
  "subfamilyId": "text.causal_parallel_block",
  "priority": "P2",
  "displayName": "Phi-2",
  "paperOrFamily": "microsoft - Causal Parallel-Block LLM",
  "summary": "Phi-2 (microsoft/phi-2) implements Causal Parallel-Block LLM via PhiForCausalLM (32 layers, D=2560; 167,963 HF downloads).",
  "mechanisms": [
    "PhiForCausalLM backbone (phi)",
    "32 layers with D=2560, 32 heads",
    "Subfamily family grammar: Causal Parallel-Block LLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 10240,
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
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=2560 - PhiForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Phi-2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Phi-2 Live Walkthrough",
    "focusSummary": "Traces Phi-2 across Causal Parallel-Block LLM (32 layers, D=2560).",
    "stageNarrations": {}
  }
})
