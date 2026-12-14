import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "WizardLMTeam/WizardCoder-15B-V1.0",
  "archKey": "wizardlmteam_wizardcoder_15b_v1_0_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "WizardCoder 15B",
  "paperOrFamily": "WizardLMTeam - Causal Dense LLM Decoder",
  "summary": "WizardCoder 15B (WizardLMTeam/WizardCoder-15B-V1.0) implements Causal Dense LLM Decoder via GPTBigCodeForCausalLM (40 layers, D=6144; 1,200 HF downloads).",
  "mechanisms": [
    "GPTBigCodeForCausalLM backbone (gpt_bigcode)",
    "40 layers with D=6144, 48 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 40,
    "heads": 48,
    "intermediate": 24576,
    "vocab": 49153,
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
        "title": "40 layers / 48 heads",
        "detail": "D=6144 - GPTBigCodeForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "WizardCoder 15B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "WizardCoder 15B Live Walkthrough",
    "focusSummary": "Traces WizardCoder 15B across Causal Dense LLM Decoder (40 layers, D=6144).",
    "stageNarrations": {}
  }
})
