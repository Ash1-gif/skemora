import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openeurollm/prelude-base",
  "archKey": "openeurollm_prelude_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "OpenEuroLLM Prelude 9B",
  "paperOrFamily": "openeurollm - Causal Dense LLM Decoder",
  "summary": "OpenEuroLLM Prelude 9B (openeurollm/prelude-base) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (36 layers, D=4096; 8,275 HF downloads).",
  "mechanisms": [
    "Qwen3ForCausalLM backbone (qwen3)",
    "36 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 36,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 12288,
    "vocab": 262145,
    "contextLength": 262144
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "36 layers / 32 heads (8 KV)",
        "detail": "D=4096 - Qwen3ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OpenEuroLLM Prelude 9B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OpenEuroLLM Prelude 9B Live Walkthrough",
    "focusSummary": "Traces OpenEuroLLM Prelude 9B across Causal Dense LLM Decoder (36 layers, D=4096).",
    "stageNarrations": {}
  }
})
