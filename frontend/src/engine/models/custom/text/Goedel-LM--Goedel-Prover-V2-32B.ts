import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Goedel-LM/Goedel-Prover-V2-32B",
  "archKey": "goedel_lm_goedel_prover_v2_32b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Goedel-Prover-V2-32B",
  "paperOrFamily": "Goedel-LM - Causal Dense LLM Decoder",
  "summary": "Goedel-Prover-V2-32B (Goedel-LM/Goedel-Prover-V2-32B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (64 layers, D=5120; 1,520 HF downloads).",
  "mechanisms": [
    "Qwen3ForCausalLM backbone (qwen3)",
    "64 layers with D=5120, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 64,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 25600,
    "vocab": 151936,
    "contextLength": 40960
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "40,960 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "64 layers / 64 heads (8 KV)",
        "detail": "D=5120 - Qwen3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Goedel-Prover-V2-32B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Goedel-Prover-V2-32B Live Walkthrough",
    "focusSummary": "Traces Goedel-Prover-V2-32B across Causal Dense LLM Decoder (64 layers, D=5120).",
    "stageNarrations": {}
  }
})
