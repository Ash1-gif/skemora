import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "baichuan-inc/Baichuan2-7B-Chat",
  "archKey": "baichuan_inc_baichuan2_7b_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Baichuan2-7B-Chat",
  "paperOrFamily": "baichuan-inc - Causal Dense LLM Decoder",
  "summary": "Baichuan2-7B-Chat (baichuan-inc/Baichuan2-7B-Chat) implements Causal Dense LLM Decoder via BaichuanForCausalLM (32 layers, D=4096; 46,902 HF downloads).",
  "mechanisms": [
    "BaichuanForCausalLM backbone (baichuan)",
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
    "intermediate": 11008,
    "vocab": 125696,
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
        "title": "32 layers / 32 heads",
        "detail": "D=4096 - BaichuanForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Baichuan2-7B-Chat Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Baichuan2-7B-Chat Live Walkthrough",
    "focusSummary": "Traces Baichuan2-7B-Chat across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
