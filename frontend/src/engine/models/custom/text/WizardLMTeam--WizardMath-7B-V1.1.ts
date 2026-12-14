import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "WizardLMTeam/WizardMath-7B-V1.1",
  "archKey": "wizardlmteam_wizardmath_7b_v1_1_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "WizardMath-7B-V1.1",
  "paperOrFamily": "WizardLMTeam - Causal Dense LLM Decoder",
  "summary": "WizardMath-7B-V1.1 (WizardLMTeam/WizardMath-7B-V1.1) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 465 HF downloads).",
  "mechanisms": [
    "MistralForCausalLM backbone (mistral)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 32000,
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
        "detail": "D=4096 - MistralForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "WizardMath-7B-V1.1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "WizardMath-7B-V1.1 Live Walkthrough",
    "focusSummary": "Traces WizardMath-7B-V1.1 across Causal Dense LLM Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
