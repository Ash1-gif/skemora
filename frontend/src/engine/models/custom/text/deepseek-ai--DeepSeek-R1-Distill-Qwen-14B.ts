import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-R1-Distill-Qwen-14B",
  "archKey": "deepseek_ai_deepseek_r1_distill_qwen_14b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "DeepSeek-R1-Distill-Qwen-14B",
  "paperOrFamily": "deepseek-ai - Causal Dense LLM Decoder",
  "summary": "DeepSeek-R1-Distill-Qwen-14B (deepseek-ai/DeepSeek-R1-Distill-Qwen-14B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (48 layers, D=5120; 54,123 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "48 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 48,
    "heads": 40,
    "kvHeads": 8,
    "intermediate": 13824,
    "vocab": 152064,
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
        "title": "48 layers / 40 heads (8 KV)",
        "detail": "D=5120 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek-R1-Distill-Qwen-14B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-R1-Distill-Qwen-14B Live Walkthrough",
    "focusSummary": "Traces DeepSeek-R1-Distill-Qwen-14B across Causal Dense LLM Decoder (48 layers, D=5120).",
    "stageNarrations": {}
  }
})
