import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "maya-research/maya1",
  "archKey": "maya_research_maya1_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "maya1",
  "paperOrFamily": "maya-research - Causal Dense LLM Decoder",
  "summary": "maya1 (maya-research/maya1) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=3072; 8,847 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "28 layers with D=3072, 24 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 28,
    "heads": 24,
    "kvHeads": 8,
    "intermediate": 8192,
    "vocab": 156960,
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
        "title": "28 layers / 24 heads (8 KV)",
        "detail": "D=3072 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "maya1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "maya1 Live Walkthrough",
    "focusSummary": "Traces maya1 across Causal Dense LLM Decoder (28 layers, D=3072).",
    "stageNarrations": {}
  }
})
