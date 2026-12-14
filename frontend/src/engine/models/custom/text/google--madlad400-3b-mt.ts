import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/madlad400-3b-mt",
  "archKey": "google_madlad400_3b_mt_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P2",
  "displayName": "MADLAD-400 3B MT",
  "paperOrFamily": "google - Sequence-to-Sequence Encoder-Decoder",
  "summary": "MADLAD-400 3B MT (google/madlad400-3b-mt) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (32 layers, D=1024; 142,562 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "32 layers with D=1024, 16 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 32,
    "heads": 16,
    "vocab": 256000,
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
        "title": "32 layers / 16 heads",
        "detail": "D=1024 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MADLAD-400 3B MT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MADLAD-400 3B MT Live Walkthrough",
    "focusSummary": "Traces MADLAD-400 3B MT across Sequence-to-Sequence Encoder-Decoder (32 layers, D=1024).",
    "stageNarrations": {}
  }
})
