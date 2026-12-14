import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "internlm/internlm2_5-7b-chat",
  "archKey": "internlm_internlm2_5_7b_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "InternLM 2.5 7B",
  "paperOrFamily": "internlm - Causal Dense LLM Decoder",
  "summary": "InternLM 2.5 7B (internlm/internlm2_5-7b-chat) implements Causal Dense LLM Decoder via InternLM2ForCausalLM (32 layers, D=4096; 19,504 HF downloads).",
  "mechanisms": [
    "InternLM2ForCausalLM backbone (internlm2)",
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
    "vocab": 92544,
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
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - InternLM2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "InternLM 2.5 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "InternLM 2.5 7B Live Walkthrough",
    "focusSummary": "Traces InternLM 2.5 7B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
