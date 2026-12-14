import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen-VL-Chat",
  "archKey": "qwen_qwen_vl_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Qwen-VL-Chat",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen-VL-Chat (Qwen/Qwen-VL-Chat) implements Causal Dense LLM Decoder via QWenLMHeadModel (32 layers, D=4096; 18,721 HF downloads).",
  "mechanisms": [
    "QWenLMHeadModel backbone (qwen)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "intermediate": 22016,
    "vocab": 151936,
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
        "title": "32 layers / 32 heads",
        "detail": "D=4096 - QWenLMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen-VL-Chat Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen-VL-Chat Live Walkthrough",
    "focusSummary": "Traces Qwen-VL-Chat across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
