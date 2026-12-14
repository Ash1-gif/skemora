import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "LGAI-EXAONE/EXAONE-3.5-7.8B-Instruct",
  "archKey": "lgai_exaone_exaone_3_5_7_8b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P2",
  "displayName": "EXAONE 3.5 7.8B",
  "paperOrFamily": "LGAI-EXAONE - Causal Dense LLM Decoder",
  "summary": "EXAONE 3.5 7.8B (LGAI-EXAONE/EXAONE-3.5-7.8B-Instruct) implements Causal Dense LLM Decoder via ExaoneForCausalLM (32 layers, D=4096; 367,748 HF downloads).",
  "mechanisms": [
    "ExaoneForCausalLM backbone (exaone)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 102400,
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
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - ExaoneForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "EXAONE 3.5 7.8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "EXAONE 3.5 7.8B Live Walkthrough",
    "focusSummary": "Traces EXAONE 3.5 7.8B across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
