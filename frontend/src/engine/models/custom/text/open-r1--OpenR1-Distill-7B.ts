import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "open-r1/OpenR1-Distill-7B",
  "archKey": "open_r1_openr1_distill_7b_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "OpenR1-Distill-7B",
  "paperOrFamily": "open-r1 - Causal Dense LLM Decoder",
  "summary": "OpenR1-Distill-7B (open-r1/OpenR1-Distill-7B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 245 HF downloads).",
  "mechanisms": [
    "Qwen2ForCausalLM backbone (qwen2)",
    "28 layers with D=3584, 28 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3584,
    "layers": 28,
    "heads": 28,
    "kvHeads": 4,
    "intermediate": 18944,
    "vocab": 152064,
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
        "title": "28 layers / 28 heads (4 KV)",
        "detail": "D=3584 - Qwen2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OpenR1-Distill-7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OpenR1-Distill-7B Live Walkthrough",
    "focusSummary": "Traces OpenR1-Distill-7B across Causal Dense LLM Decoder (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
