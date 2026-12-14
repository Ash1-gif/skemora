import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google-t5/t5-11b",
  "archKey": "google_t5_t5_11b_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P4",
  "displayName": "T5 11B",
  "paperOrFamily": "google-t5 - Sequence-to-Sequence Encoder-Decoder",
  "summary": "T5 11B (google-t5/t5-11b) implements Sequence-to-Sequence Encoder-Decoder via T5WithLMHeadModel (24 layers, D=1024; 8,355 HF downloads).",
  "mechanisms": [
    "T5WithLMHeadModel backbone (t5)",
    "24 layers with D=1024, 128 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 128,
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
        "title": "24 layers / 128 heads",
        "detail": "D=1024 - T5WithLMHeadModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "T5 11B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "T5 11B Live Walkthrough",
    "focusSummary": "Traces T5 11B across Sequence-to-Sequence Encoder-Decoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
