import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "hkunlp/instructor-large",
  "archKey": "hkunlp_instructor_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "instructor-large",
  "paperOrFamily": "hkunlp - Sequence-to-Sequence Encoder-Decoder",
  "summary": "instructor-large (hkunlp/instructor-large) implements Sequence-to-Sequence Encoder-Decoder via T5EncoderModel (24 layers, D=1024; 96,648 HF downloads).",
  "mechanisms": [
    "T5EncoderModel backbone (t5)",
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
        "detail": "D=1024 - T5EncoderModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "instructor-large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "instructor-large Live Walkthrough",
    "focusSummary": "Traces instructor-large across Sequence-to-Sequence Encoder-Decoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
