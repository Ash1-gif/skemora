import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sshleifer/distilbart-cnn-12-6",
  "archKey": "sshleifer_distilbart_cnn_12_6_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "distilbart-cnn-12-6",
  "paperOrFamily": "sshleifer - Sequence-to-Sequence Encoder-Decoder",
  "summary": "distilbart-cnn-12-6 (sshleifer/distilbart-cnn-12-6) implements Sequence-to-Sequence Encoder-Decoder via BartForConditionalGeneration (12 layers, D=1024; 123,045 HF downloads).",
  "mechanisms": [
    "BartForConditionalGeneration backbone (bart)",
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
    "vocab": 50264,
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
        "detail": "D=1024 - BartForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "distilbart-cnn-12-6 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "distilbart-cnn-12-6 Live Walkthrough",
    "focusSummary": "Traces distilbart-cnn-12-6 across Sequence-to-Sequence Encoder-Decoder (12 layers, D=1024).",
    "stageNarrations": {}
  }
})
