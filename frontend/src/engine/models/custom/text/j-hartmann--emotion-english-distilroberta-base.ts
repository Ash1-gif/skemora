import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "j-hartmann/emotion-english-distilroberta-base",
  "archKey": "j_hartmann_emotion_english_distilroberta_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "emotion-english-distilroberta-base",
  "paperOrFamily": "j-hartmann - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "emotion-english-distilroberta-base (j-hartmann/emotion-english-distilroberta-base) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForSequenceClassification (6 layers, D=768; 350,034 HF downloads).",
  "mechanisms": [
    "RobertaForSequenceClassification backbone (roberta)",
    "6 layers with D=768, 12 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 6,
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
        "title": "6 layers / 12 heads",
        "detail": "D=768 - RobertaForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "emotion-english-distilroberta-base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "emotion-english-distilroberta-base Live Walkthrough",
    "focusSummary": "Traces emotion-english-distilroberta-base across Bidirectional Encoder (Post-LN / Classic) (6 layers, D=768).",
    "stageNarrations": {}
  }
})
