import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/pegasus-xsum",
  "archKey": "google_pegasus_xsum_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "Pegasus",
  "paperOrFamily": "google - Sequence-to-Sequence Encoder-Decoder",
  "summary": "Pegasus (google/pegasus-xsum) implements Sequence-to-Sequence Encoder-Decoder via PegasusForConditionalGeneration (16 layers, D=1024; 88,305 HF downloads).",
  "mechanisms": [
    "PegasusForConditionalGeneration backbone (pegasus)",
    "16 layers with D=1024, 16 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 16,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 96103,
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
        "title": "16 layers / 16 heads",
        "detail": "D=1024 - PegasusForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Pegasus Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Pegasus Live Walkthrough",
    "focusSummary": "Traces Pegasus across Sequence-to-Sequence Encoder-Decoder (16 layers, D=1024).",
    "stageNarrations": {}
  }
})
