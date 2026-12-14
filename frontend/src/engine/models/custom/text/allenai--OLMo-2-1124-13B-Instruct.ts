import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/OLMo-2-1124-13B-Instruct",
  "archKey": "allenai_olmo_2_1124_13b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P4",
  "displayName": "OLMo 2 13B",
  "paperOrFamily": "allenai - Causal Dense LLM Decoder",
  "summary": "OLMo 2 13B (allenai/OLMo-2-1124-13B-Instruct) implements Causal Dense LLM Decoder via Olmo2ForCausalLM (40 layers, D=5120; 12,664 HF downloads).",
  "mechanisms": [
    "Olmo2ForCausalLM backbone (olmo2)",
    "40 layers with D=5120, 40 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 40,
    "heads": 40,
    "kvHeads": 40,
    "intermediate": 13824,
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
        "title": "40 layers / 40 heads (40 KV)",
        "detail": "D=5120 - Olmo2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OLMo 2 13B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OLMo 2 13B Live Walkthrough",
    "focusSummary": "Traces OLMo 2 13B across Causal Dense LLM Decoder (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
