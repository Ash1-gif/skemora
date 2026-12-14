import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/deepseek-coder-33b-instruct",
  "archKey": "deepseek_ai_deepseek_coder_33b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "DeepSeek-Coder 33B",
  "paperOrFamily": "deepseek-ai - Causal Dense LLM Decoder",
  "summary": "DeepSeek-Coder 33B (deepseek-ai/deepseek-coder-33b-instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (62 layers, D=7168; 2,635 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "62 layers with D=7168, 56 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 62,
    "heads": 56,
    "kvHeads": 8,
    "intermediate": 19200,
    "vocab": 32256,
    "contextLength": 16384
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "16,384 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "62 layers / 56 heads (8 KV)",
        "detail": "D=7168 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeepSeek-Coder 33B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-Coder 33B Live Walkthrough",
    "focusSummary": "Traces DeepSeek-Coder 33B across Causal Dense LLM Decoder (62 layers, D=7168).",
    "stageNarrations": {}
  }
})
