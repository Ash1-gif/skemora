import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-R1-Distill-Llama-70B",
  "archKey": "deepseek_ai_deepseek_r1_distill_llama_70b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "DeepSeek-R1-Distill-Llama-70B",
  "paperOrFamily": "deepseek-ai - Causal Dense LLM Decoder",
  "summary": "DeepSeek-R1-Distill-Llama-70B (deepseek-ai/DeepSeek-R1-Distill-Llama-70B) implements Causal Dense LLM Decoder via LlamaForCausalLM (80 layers, D=8192; 15,531 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "80 layers with D=8192, 64 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 80,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 28672,
    "vocab": 128256,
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
        "title": "80 layers / 64 heads (8 KV)",
        "detail": "D=8192 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek-R1-Distill-Llama-70B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-R1-Distill-Llama-70B Live Walkthrough",
    "focusSummary": "Traces DeepSeek-R1-Distill-Llama-70B across Causal Dense LLM Decoder (80 layers, D=8192).",
    "stageNarrations": {}
  }
})
