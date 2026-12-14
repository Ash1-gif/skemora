import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "EleutherAI/gpt-neo-125m",
  "archKey": "eleutherai_gpt_neo_125m_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "gpt-neo-125m",
  "paperOrFamily": "EleutherAI - Causal Dense LLM Decoder",
  "summary": "gpt-neo-125m (EleutherAI/gpt-neo-125m) implements Causal Dense LLM Decoder via GPTNeoForCausalLM (12 layers, D=768; 47,920 HF downloads).",
  "mechanisms": [
    "GPTNeoForCausalLM backbone (gpt_neo)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "vocab": 50257,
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - GPTNeoForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "gpt-neo-125m Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "gpt-neo-125m Live Walkthrough",
    "focusSummary": "Traces gpt-neo-125m across Causal Dense LLM Decoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
