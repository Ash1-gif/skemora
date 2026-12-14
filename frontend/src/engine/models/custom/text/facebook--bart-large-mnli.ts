import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/bart-large-mnli",
  "archKey": "facebook_bart_large_mnli_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P1",
  "displayName": "bart-large-mnli",
  "paperOrFamily": "facebook - Sequence-to-Sequence Encoder-Decoder",
  "summary": "bart-large-mnli (facebook/bart-large-mnli) implements Sequence-to-Sequence Encoder-Decoder via BartForSequenceClassification (12 layers, D=1024; 2,780,024 HF downloads).",
  "mechanisms": [
    "BartForSequenceClassification backbone (bart)",
    "12 layers with D=1024, 16 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 12,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 50265,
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
        "title": "12 layers / 16 heads",
        "detail": "D=1024 - BartForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "bart-large-mnli Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "bart-large-mnli Live Walkthrough",
    "focusSummary": "Traces bart-large-mnli across Sequence-to-Sequence Encoder-Decoder (12 layers, D=1024).",
    "stageNarrations": {}
  }
})
