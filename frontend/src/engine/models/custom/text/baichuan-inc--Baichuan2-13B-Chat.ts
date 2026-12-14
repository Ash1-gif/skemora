import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "baichuan-inc/Baichuan2-13B-Chat",
  "archKey": "baichuan_inc_baichuan2_13b_chat_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "Baichuan 2 13B",
  "paperOrFamily": "baichuan-inc - Causal Dense LLM Decoder",
  "summary": "Baichuan 2 13B (baichuan-inc/Baichuan2-13B-Chat) implements Causal Dense LLM Decoder via BaichuanForCausalLM (40 layers, D=5120; 7,810 HF downloads).",
  "mechanisms": [
    "BaichuanForCausalLM backbone (baichuan)",
    "40 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 40,
    "heads": 40,
    "intermediate": 13696,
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
        "title": "40 layers / 40 heads",
        "detail": "D=5120 - BaichuanForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Baichuan 2 13B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Baichuan 2 13B Live Walkthrough",
    "focusSummary": "Traces Baichuan 2 13B across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
