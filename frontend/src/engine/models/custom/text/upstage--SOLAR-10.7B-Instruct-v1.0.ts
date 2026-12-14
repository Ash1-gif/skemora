import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "upstage/SOLAR-10.7B-Instruct-v1.0",
  "archKey": "upstage_solar_10_7b_instruct_v1_0_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Solar 10.7B",
  "paperOrFamily": "upstage - Causal Dense LLM Decoder",
  "summary": "Solar 10.7B (upstage/SOLAR-10.7B-Instruct-v1.0) implements Causal Dense LLM Decoder via LlamaForCausalLM (48 layers, D=4096; 31,554 HF downloads).",
  "mechanisms": [
    "LlamaForCausalLM backbone (llama)",
    "48 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 48,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 32000,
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
        "title": "48 layers / 32 heads (8 KV)",
        "detail": "D=4096 - LlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Solar 10.7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Solar 10.7B Live Walkthrough",
    "focusSummary": "Traces Solar 10.7B across Causal Dense LLM Decoder (48 layers, D=4096).",
    "stageNarrations": {}
  }
})
