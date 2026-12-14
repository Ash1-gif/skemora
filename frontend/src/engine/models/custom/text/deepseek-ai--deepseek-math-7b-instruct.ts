import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/deepseek-math-7b-instruct",
  "archKey": "deepseek_ai_deepseek_math_7b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "deepseek-math-7b-instruct",
  "paperOrFamily": "deepseek-ai - Causal Dense LLM Decoder",
  "summary": "deepseek-math-7b-instruct (deepseek-ai/deepseek-math-7b-instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=4096; 1,861 HF downloads).",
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
    "focusLabel": "deepseek-math-7b-instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "deepseek-math-7b-instruct Live Walkthrough",
    "focusSummary": "Traces deepseek-math-7b-instruct across Causal Dense LLM Decoder (30 layers, D=4096).",
    "stageNarrations": {}
  }
})
