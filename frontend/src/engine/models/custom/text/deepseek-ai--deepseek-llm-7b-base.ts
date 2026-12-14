import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/deepseek-llm-7b-base",
  "archKey": "deepseek_ai_deepseek_llm_7b_base_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "DeepSeek-LLM-7B",
  "paperOrFamily": "deepseek-ai - Causal Dense LLM Decoder",
  "summary": "DeepSeek-LLM-7B (deepseek-ai/deepseek-llm-7b-base) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=4096; 29,873 HF downloads).",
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
    "focusLabel": "DeepSeek-LLM-7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-LLM-7B Live Walkthrough",
    "focusSummary": "Traces DeepSeek-LLM-7B across Causal Dense LLM Decoder (30 layers, D=4096).",
    "stageNarrations": {}
  }
})
