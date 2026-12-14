import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "cardiffnlp/twitter-roberta-base-sentiment-latest",
  "archKey": "cardiffnlp_twitter_roberta_base_sentiment_latest_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "twitter-roberta-base-sentiment-latest",
  "paperOrFamily": "cardiffnlp - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "twitter-roberta-base-sentiment-latest (cardiffnlp/twitter-roberta-base-sentiment-latest) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForSequenceClassification (12 layers, D=768; 2,113,686 HF downloads).",
  "mechanisms": [
    "RobertaForSequenceClassification backbone (roberta)",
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
        "detail": "D=768 - RobertaForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "twitter-roberta-base-sentiment-latest Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "twitter-roberta-base-sentiment-latest Live Walkthrough",
    "focusSummary": "Traces twitter-roberta-base-sentiment-latest across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
