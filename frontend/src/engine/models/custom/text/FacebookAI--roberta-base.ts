import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "FacebookAI/roberta-base",
  "archKey": "facebookai_roberta_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "RoBERTa Base",
  "paperOrFamily": "FacebookAI - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "RoBERTa Base (FacebookAI/roberta-base) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForMaskedLM (12 layers, D=768; 7,452,353 HF downloads).",
  "mechanisms": [
    "RobertaForMaskedLM backbone (roberta)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 50265,
    "contextLength": 514
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "514 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - RobertaForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "RoBERTa Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "RoBERTa Base Live Walkthrough",
    "focusSummary": "Traces RoBERTa Base across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
