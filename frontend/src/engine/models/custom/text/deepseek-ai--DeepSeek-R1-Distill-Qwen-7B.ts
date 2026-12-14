import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-R1-Distill-Qwen-7B",
  "archKey": "deepseek_ai_deepseek_r1_distill_qwen_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "DeepSeek-R1-Distill-Qwen-7B",
  "paperOrFamily": "deepseek-ai - Causal Dense LLM Decoder",
  "summary": "DeepSeek-R1-Distill-Qwen-7B (deepseek-ai/DeepSeek-R1-Distill-Qwen-7B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 271,603 HF downloads).",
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
        "title": "28 layers / 28 heads (4 KV)",
        "detail": "D=3584 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek-R1-Distill-Qwen-7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-R1-Distill-Qwen-7B Live Walkthrough",
    "focusSummary": "Traces DeepSeek-R1-Distill-Qwen-7B across Causal Dense LLM Decoder (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
