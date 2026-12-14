import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "distilbert/distilbert-base-uncased",
  "archKey": "distilbert_distilbert_base_uncased_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "DistilBERT",
  "paperOrFamily": "distilbert - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "DistilBERT (distilbert/distilbert-base-uncased) implements Bidirectional Encoder (Post-LN / Classic) via DistilBertForMaskedLM (3 architectural stages, D=768; 3,538,864 HF downloads).",
  "mechanisms": [
    "DistilBertForMaskedLM backbone (distilbert)",
    "3 architectural stages with D=768",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 768,
    "vocab": 30522,
    "contextLength": 512
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "512 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "Bidirectional",
        "detail": "D=768 - DistilBertForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DistilBERT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DistilBERT Live Walkthrough",
    "focusSummary": "Traces DistilBERT across Bidirectional Encoder (Post-LN / Classic) (3 architectural stages, D=768).",
    "stageNarrations": {}
  }
})
