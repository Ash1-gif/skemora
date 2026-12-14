import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/DeepSeek-Prover-V1.5-RL",
  "archKey": "deepseek_ai_deepseek_prover_v1_5_rl_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "DeepSeek-Prover-V1.5",
  "paperOrFamily": "deepseek-ai - Causal Dense LLM Decoder",
  "summary": "DeepSeek-Prover-V1.5 (deepseek-ai/DeepSeek-Prover-V1.5-RL) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=4096; 2,445 HF downloads).",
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
    "focusLabel": "DeepSeek-Prover-V1.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-Prover-V1.5 Live Walkthrough",
    "focusSummary": "Traces DeepSeek-Prover-V1.5 across Causal Dense LLM Decoder (30 layers, D=4096).",
    "stageNarrations": {}
  }
})
