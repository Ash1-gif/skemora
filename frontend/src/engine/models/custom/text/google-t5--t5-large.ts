import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google-t5/t5-large",
  "archKey": "google_t5_t5_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P2",
  "displayName": "T5 Large",
  "paperOrFamily": "google-t5 - Sequence-to-Sequence Encoder-Decoder",
  "summary": "T5 Large (google-t5/t5-large) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=1024; 271,963 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "vocab": 32128,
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "T5 Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "T5 Large Live Walkthrough",
    "focusSummary": "Traces T5 Large across Sequence-to-Sequence Encoder-Decoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
