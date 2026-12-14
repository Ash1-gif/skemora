import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HKUSTAudio/Llasa-3B",
  "archKey": "hkustaudio_llasa_3b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Llasa-3B",
  "paperOrFamily": "HKUSTAudio - Causal Dense LLM Decoder",
  "summary": "Llasa-3B (HKUSTAudio/Llasa-3B) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=3072; 352 HF downloads).",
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
    "vocab": 193800,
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
    "focusLabel": "Llasa-3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Llasa-3B Live Walkthrough",
    "focusSummary": "Traces Llasa-3B across Causal Dense LLM Decoder (28 layers, D=3072).",
    "stageNarrations": {}
  }
})
