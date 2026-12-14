import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "distilbert/distilbert-base-uncased-finetuned-sst-2-english",
  "archKey": "distilbert_distilbert_base_uncased_finetuned_sst_2_english_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "distilbert-base-uncased-finetuned-sst-2-english",
  "paperOrFamily": "distilbert - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "distilbert-base-uncased-finetuned-sst-2-english (distilbert/distilbert-base-uncased-finetuned-sst-2-english) implements Bidirectional Encoder (Post-LN / Classic) via DistilBertForSequenceClassification (3 architectural stages, D=768; 3,203,876 HF downloads).",
  "mechanisms": [
    "DistilBertForSequenceClassification backbone (distilbert)",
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
        "detail": "D=768 - DistilBertForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "distilbert-base-uncased-finetuned-sst-2-english Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "distilbert-base-uncased-finetuned-sst-2-english Live Walkthrough",
    "focusSummary": "Traces distilbert-base-uncased-finetuned-sst-2-english across Bidirectional Encoder (Post-LN / Classic) (3 architectural stages, D=768).",
    "stageNarrations": {}
  }
})
