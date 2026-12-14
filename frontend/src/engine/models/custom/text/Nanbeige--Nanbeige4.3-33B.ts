import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Nanbeige/Nanbeige4.3-33B",
  "archKey": "nanbeige_nanbeige4_3_33b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Nanbeige 4.3 33B",
  "paperOrFamily": "Nanbeige - Causal Dense LLM Decoder",
  "summary": "Nanbeige 4.3 33B (Nanbeige/Nanbeige4.3-33B) implements Causal Dense LLM Decoder via LlamaForCausalLM (52 layers, D=7168; 12,389 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "52 layers with D=7168, 56 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 52,
    "heads": 56,
    "kvHeads": 8,
    "intermediate": 22016,
    "vocab": 166912,
    "contextLength": 524288
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "524,288 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "52 layers / 56 heads (8 KV)",
        "detail": "D=7168 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Nanbeige 4.3 33B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Nanbeige 4.3 33B Live Walkthrough",
    "focusSummary": "Traces Nanbeige 4.3 33B across Causal Dense LLM Decoder (52 layers, D=7168).",
    "stageNarrations": {}
  }
})
