import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "gorilla-llm/gorilla-openfunctions-v2",
  "archKey": "gorilla_llm_gorilla_openfunctions_v2_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "gorilla-openfunctions-v2",
  "paperOrFamily": "gorilla-llm - Causal Dense LLM Decoder",
  "summary": "gorilla-openfunctions-v2 (gorilla-llm/gorilla-openfunctions-v2) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=4096; 211 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "30 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 30,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 11008,
    "vocab": 102400,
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
        "title": "30 layers / 32 heads (32 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "gorilla-openfunctions-v2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "gorilla-openfunctions-v2 Live Walkthrough",
    "focusSummary": "Traces gorilla-openfunctions-v2 across Causal Dense LLM Decoder (30 layers, D=4096).",
    "stageNarrations": {}
  }
})
