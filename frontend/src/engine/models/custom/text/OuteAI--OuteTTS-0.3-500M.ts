import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "OuteAI/OuteTTS-0.3-500M",
  "archKey": "outeai_outetts_0_3_500m_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "OuteTTS",
  "paperOrFamily": "OuteAI - Causal Dense LLM Decoder",
  "summary": "OuteTTS (OuteAI/OuteTTS-0.3-500M) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (24 layers, D=896; 945 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "24 layers with D=896, 14 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 896,
    "layers": 24,
    "heads": 14,
    "kvHeads": 2,
    "intermediate": 4864,
    "vocab": 157696,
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
        "title": "24 layers / 14 heads (2 KV)",
        "detail": "D=896 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OuteTTS Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OuteTTS Live Walkthrough",
    "focusSummary": "Traces OuteTTS across Causal Dense LLM Decoder (24 layers, D=896).",
    "stageNarrations": {}
  }
})
