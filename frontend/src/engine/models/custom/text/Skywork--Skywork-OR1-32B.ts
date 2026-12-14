import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Skywork/Skywork-OR1-32B",
  "archKey": "skywork_skywork_or1_32b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "Skywork-OR1-32B",
  "paperOrFamily": "Skywork - Causal Dense LLM Decoder",
  "summary": "Skywork-OR1-32B (Skywork/Skywork-OR1-32B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (64 layers, D=5120; 195 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "64 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 64,
    "heads": 40,
    "kvHeads": 8,
    "intermediate": 27648,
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
        "title": "64 layers / 40 heads (8 KV)",
        "detail": "D=5120 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Skywork-OR1-32B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Skywork-OR1-32B Live Walkthrough",
    "focusSummary": "Traces Skywork-OR1-32B across Causal Dense LLM Decoder (64 layers, D=5120).",
    "stageNarrations": {}
  }
})
