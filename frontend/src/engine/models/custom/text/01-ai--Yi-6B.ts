import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "01-ai/Yi-6B",
  "archKey": "01_ai_yi_6b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Yi-6B",
  "paperOrFamily": "01-ai - Causal Dense LLM Decoder",
  "summary": "Yi-6B (01-ai/Yi-6B) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 18,325 HF downloads).",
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
    "kvHeads": 4,
    "intermediate": 11008,
    "vocab": 64000,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (4 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Yi-6B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Yi-6B Live Walkthrough",
    "focusSummary": "Traces Yi-6B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
