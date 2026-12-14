import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen1.5-7B-Chat",
  "archKey": "qwen_qwen1_5_7b_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Qwen1.5-7B-Chat",
  "paperOrFamily": "Qwen - Causal Dense LLM Decoder",
  "summary": "Qwen1.5-7B-Chat (Qwen/Qwen1.5-7B-Chat) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (32 layers, D=4096; 10,983 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 11008,
    "vocab": 151936,
    "contextLength": 32768
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "32,768 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=4096 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Qwen1.5-7B-Chat Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Qwen1.5-7B-Chat Live Walkthrough",
    "focusSummary": "Traces Qwen1.5-7B-Chat across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
