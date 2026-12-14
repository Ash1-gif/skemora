import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B",
  "archKey": "deepseek_ai_deepseek_r1_distill_qwen_1_5b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "DeepSeek-R1-Distill-Qwen-1.5B",
  "paperOrFamily": "deepseek-ai - Causal Dense LLM Decoder",
  "summary": "DeepSeek-R1-Distill-Qwen-1.5B (deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=1536; 507,127 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "28 layers with D=1536, 12 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 1536,
    "layers": 28,
    "heads": 12,
    "kvHeads": 2,
    "intermediate": 8960,
    "vocab": 151936,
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
        "title": "28 layers / 12 heads (2 KV)",
        "detail": "D=1536 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek-R1-Distill-Qwen-1.5B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-R1-Distill-Qwen-1.5B Live Walkthrough",
    "focusSummary": "Traces DeepSeek-R1-Distill-Qwen-1.5B across Causal Dense LLM Decoder (28 layers, D=1536).",
    "stageNarrations": {}
  }
})
