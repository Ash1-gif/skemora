import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "agentica-org/DeepSWE-Preview",
  "archKey": "agentica_org_deepswe_preview_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "DeepSWE 32B",
  "paperOrFamily": "agentica-org - Causal Dense LLM Decoder",
  "summary": "DeepSWE 32B (agentica-org/DeepSWE-Preview) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (64 layers, D=5120; 783 HF downloads).",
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
    "focusLabel": "DeepSWE 32B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSWE 32B Live Walkthrough",
    "focusSummary": "Traces DeepSWE 32B across Causal Dense LLM Decoder (64 layers, D=5120).",
    "stageNarrations": {}
  }
})
