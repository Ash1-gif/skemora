import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "m42-health/Llama3-Med42-8B",
  "archKey": "m42_health_llama3_med42_8b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Med42 Llama3 8B",
  "paperOrFamily": "m42-health - Causal Dense LLM Decoder",
  "summary": "Med42 Llama3 8B (m42-health/Llama3-Med42-8B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 2,152 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 128256,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Med42 Llama3 8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Med42 Llama3 8B Live Walkthrough",
    "focusSummary": "Traces Med42 Llama3 8B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
