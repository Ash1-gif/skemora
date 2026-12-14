import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ibm-granite/granite-20b-code-instruct",
  "archKey": "ibm_granite_granite_20b_code_instruct_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "IBM Granite Code 20B",
  "paperOrFamily": "ibm-granite - Causal Dense LLM Decoder",
  "summary": "IBM Granite Code 20B (ibm-granite/granite-20b-code-instruct) implements Causal Dense LLM Decoder via GPTBigCodeForCausalLM (52 layers, D=6144; 1,488 HF downloads).",
  "mechanisms": [
    "GPTBigCodeForCausalLM backbone (gpt_bigcode)",
    "52 layers with D=6144, 48 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 52,
    "heads": 48,
    "intermediate": 24576,
    "vocab": 49152,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "52 layers / 48 heads",
        "detail": "D=6144 - GPTBigCodeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "IBM Granite Code 20B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "IBM Granite Code 20B Live Walkthrough",
    "focusSummary": "Traces IBM Granite Code 20B across Causal Dense LLM Decoder (52 layers, D=6144).",
    "stageNarrations": {}
  }
})
