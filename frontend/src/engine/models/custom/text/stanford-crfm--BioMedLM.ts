import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "stanford-crfm/BioMedLM",
  "archKey": "stanford_crfm_biomedlm_arch",
  "family": "text",
  "subfamilyId": "text.causal_dense_llm",
  "priority": "P5",
  "displayName": "BioMedLM",
  "paperOrFamily": "stanford-crfm - Causal Dense LLM Decoder",
  "summary": "BioMedLM (stanford-crfm/BioMedLM) implements Causal Dense LLM Decoder via GPT2LMHeadModel (32 layers, D=2560; 1,780 HF downloads).",
  "mechanisms": [
    "GPT2LMHeadModel backbone (gpt2)",
    "32 layers with D=2560, 20 heads",
    "Subfamily family grammar: Causal Dense LLM Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 32,
    "heads": 20,
    "vocab": 28896,
    "contextLength": 1024
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,024 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 20 heads",
        "detail": "D=2560 - GPT2LMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BioMedLM Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BioMedLM Live Walkthrough",
    "focusSummary": "Traces BioMedLM across Causal Dense LLM Decoder (32 layers, D=2560).",
    "stageNarrations": {}
  }
})
