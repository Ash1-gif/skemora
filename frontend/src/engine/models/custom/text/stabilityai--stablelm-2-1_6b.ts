import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "stabilityai/stablelm-2-1_6b",
  "archKey": "stabilityai_stablelm_2_1_6b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "stablelm-2-1_6b",
  "paperOrFamily": "stabilityai - Causal Dense LLM Decoder",
  "summary": "stablelm-2-1_6b (stabilityai/stablelm-2-1_6b) implements Causal Dense LLM Decoder via StableLmForCausalLM (24 layers, D=2048; 11,320 HF downloads).",
  "mechanisms": [
    "StableLmForCausalLM backbone (stablelm)",
    "24 layers with D=2048, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 24,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 5632,
    "vocab": 100352,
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
        "title": "24 layers / 32 heads (32 KV)",
        "detail": "D=2048 - StableLmForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "stablelm-2-1_6b Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "stablelm-2-1_6b Live Walkthrough",
    "focusSummary": "Traces stablelm-2-1_6b across Causal Dense LLM Decoder (24 layers, D=2048).",
    "stageNarrations": {}
  }
})
