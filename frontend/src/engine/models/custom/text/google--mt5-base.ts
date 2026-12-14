import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/mt5-base",
  "archKey": "google_mt5_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "mT5 Base",
  "paperOrFamily": "google - Sequence-to-Sequence Encoder-Decoder",
  "summary": "mT5 Base (google/mt5-base) implements Sequence-to-Sequence Encoder-Decoder via MT5ForConditionalGeneration (12 layers, D=768; 23,593 HF downloads).",
  "mechanisms": [
    "MT5ForConditionalGeneration backbone (mt5)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "vocab": 250112
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "MT5ForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - MT5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "mT5 Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "mT5 Base Live Walkthrough",
    "focusSummary": "Traces mT5 Base across Sequence-to-Sequence Encoder-Decoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
