import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/OLMo-2-1124-7B-Instruct",
  "archKey": "allenai_olmo_2_1124_7b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P3",
  "displayName": "OLMo 2 7B Instruct",
  "paperOrFamily": "allenai - Causal Dense LLM Decoder",
  "summary": "OLMo 2 7B Instruct (allenai/OLMo-2-1124-7B-Instruct) implements Causal Dense LLM Decoder via Olmo2ForCausalLM (32 layers, D=4096; 40,322 HF downloads).",
  "mechanisms": [
    "Olmo2ForCausalLM backbone (olmo2)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 11008,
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
        "title": "32 layers / 32 heads (32 KV)",
        "detail": "D=4096 - Olmo2ForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OLMo 2 7B Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OLMo 2 7B Instruct Live Walkthrough",
    "focusSummary": "Traces OLMo 2 7B Instruct across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
