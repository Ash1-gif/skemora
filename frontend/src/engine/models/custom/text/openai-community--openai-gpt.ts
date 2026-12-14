import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai-community/openai-gpt",
  "archKey": "openai_community_openai_gpt_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "GPT-1",
  "paperOrFamily": "openai-community - Causal Dense LLM Decoder",
  "summary": "GPT-1 (openai-community/openai-gpt) implements Causal Dense LLM Decoder via OpenAIGPTLMHeadModel (12 layers, D=768; 40,254 HF downloads).",
  "mechanisms": [
    "OpenAIGPTLMHeadModel backbone (openai-gpt)",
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
    "vocab": 40478,
    "contextLength": 512
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "512 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - OpenAIGPTLMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GPT-1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GPT-1 Live Walkthrough",
    "focusSummary": "Traces GPT-1 across Causal Dense LLM Decoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
