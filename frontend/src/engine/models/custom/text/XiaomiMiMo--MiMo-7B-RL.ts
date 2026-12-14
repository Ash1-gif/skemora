import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "XiaomiMiMo/MiMo-7B-RL",
  "archKey": "xiaomimimo_mimo_7b_rl_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "MiMo-7B-RL",
  "paperOrFamily": "XiaomiMiMo - Causal Dense LLM Decoder",
  "summary": "MiMo-7B-RL (XiaomiMiMo/MiMo-7B-RL) implements Causal Dense LLM Decoder via MiMoForCausalLM (36 layers, D=4096; 28,183 HF downloads).",
  "mechanisms": [
    "MiMoForCausalLM backbone (mimo)",
    "36 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 36,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 11008,
    "vocab": 151680,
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
        "title": "36 layers / 32 heads (8 KV)",
        "detail": "D=4096 - MiMoForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MiMo-7B-RL Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MiMo-7B-RL Live Walkthrough",
    "focusSummary": "Traces MiMo-7B-RL across Causal Dense LLM Decoder (36 layers, D=4096).",
    "stageNarrations": {}
  }
})
