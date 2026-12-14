import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nlptown/bert-base-multilingual-uncased-sentiment",
  "archKey": "nlptown_bert_base_multilingual_uncased_sentiment_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "bert-base-multilingual-uncased-sentiment",
  "paperOrFamily": "nlptown - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "bert-base-multilingual-uncased-sentiment (nlptown/bert-base-multilingual-uncased-sentiment) implements Bidirectional Encoder (Post-LN / Classic) via BertForSequenceClassification (12 layers, D=768; 450,656 HF downloads).",
  "mechanisms": [
    "BertForSequenceClassification backbone (bert)",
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
    "vocab": 105879,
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - BertForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "bert-base-multilingual-uncased-sentiment Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "bert-base-multilingual-uncased-sentiment Live Walkthrough",
    "focusSummary": "Traces bert-base-multilingual-uncased-sentiment across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
