import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "FreedomIntelligence/HuatuoGPT-o1-7B",
  "archKey": "freedomintelligence_huatuogpt_o1_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "HuatuoGPT-o1-7B",
  "paperOrFamily": "FreedomIntelligence - Causal Dense LLM Decoder",
  "summary": "HuatuoGPT-o1-7B (FreedomIntelligence/HuatuoGPT-o1-7B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 453 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "28 layers with D=3584, 28 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3584,
    "layers": 28,
    "heads": 28,
    "kvHeads": 4,
    "intermediate": 18944,
    "vocab": 152064,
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
        "title": "28 layers / 28 heads (4 KV)",
        "detail": "D=3584 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "HuatuoGPT-o1-7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "HuatuoGPT-o1-7B Live Walkthrough",
    "focusSummary": "Traces HuatuoGPT-o1-7B across Causal Dense LLM Decoder (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
