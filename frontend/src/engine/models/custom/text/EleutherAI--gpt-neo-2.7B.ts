import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "EleutherAI/gpt-neo-2.7B",
  "archKey": "eleutherai_gpt_neo_2_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "GPT-Neo 2.7B",
  "paperOrFamily": "EleutherAI - Causal Dense LLM Decoder",
  "summary": "GPT-Neo 2.7B (EleutherAI/gpt-neo-2.7B) implements Causal Dense LLM Decoder via GPTNeoForCausalLM (32 layers, D=2560; 10,463 HF downloads).",
  "mechanisms": [
    "GPTNeoForCausalLM backbone (gpt_neo)",
    "32 layers with D=2560, 20 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 32,
    "heads": 20,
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
        "title": "32 layers / 20 heads",
        "detail": "D=2560 - GPTNeoForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GPT-Neo 2.7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GPT-Neo 2.7B Live Walkthrough",
    "focusSummary": "Traces GPT-Neo 2.7B across Causal Dense LLM Decoder (32 layers, D=2560).",
    "stageNarrations": {}
  }
})
