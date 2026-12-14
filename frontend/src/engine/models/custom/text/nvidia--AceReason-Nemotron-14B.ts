import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/AceReason-Nemotron-14B",
  "archKey": "nvidia_acereason_nemotron_14b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "AceReason-Nemotron-14B",
  "paperOrFamily": "nvidia - Causal Dense LLM Decoder",
  "summary": "AceReason-Nemotron-14B (nvidia/AceReason-Nemotron-14B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (48 layers, D=5120; 961 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "48 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 48,
    "heads": 40,
    "kvHeads": 8,
    "intermediate": 13824,
    "vocab": 152064,
    "contextLength": 131072
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "48 layers / 40 heads (8 KV)",
        "detail": "D=5120 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "AceReason-Nemotron-14B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "AceReason-Nemotron-14B Live Walkthrough",
    "focusSummary": "Traces AceReason-Nemotron-14B across Causal Dense LLM Decoder (48 layers, D=5120).",
    "stageNarrations": {}
  }
})
