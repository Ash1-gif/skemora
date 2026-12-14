import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "stabilityai/stable-code-3b",
  "archKey": "stabilityai_stable_code_3b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "Stable Code 3B",
  "paperOrFamily": "stabilityai - Causal Dense LLM Decoder",
  "summary": "Stable Code 3B (stabilityai/stable-code-3b) implements Causal Dense LLM Decoder via StableLmForCausalLM (32 layers, D=2560; 18,537 HF downloads).",
  "mechanisms": [
    "StableLmForCausalLM backbone (stablelm)",
    "32 layers with D=2560, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 6912,
    "vocab": 50304,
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
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=2560 - StableLmForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Stable Code 3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Stable Code 3B Live Walkthrough",
    "focusSummary": "Traces Stable Code 3B across Causal Dense LLM Decoder (32 layers, D=2560).",
    "stageNarrations": {}
  }
})
