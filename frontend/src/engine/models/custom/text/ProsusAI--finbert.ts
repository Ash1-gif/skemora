import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ProsusAI/finbert",
  "archKey": "prosusai_finbert_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "finbert",
  "paperOrFamily": "ProsusAI - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "finbert (ProsusAI/finbert) implements Bidirectional Encoder (Post-LN / Classic) via BertForSequenceClassification (12 layers, D=768; 3,152,593 HF downloads).",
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - BertForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "finbert Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "finbert Live Walkthrough",
    "focusSummary": "Traces finbert across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
