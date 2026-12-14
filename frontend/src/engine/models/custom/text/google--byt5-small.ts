import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/byt5-small",
  "archKey": "google_byt5_small_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "byt5-small",
  "paperOrFamily": "google - Sequence-to-Sequence Encoder-Decoder",
  "summary": "byt5-small (google/byt5-small) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=1472; 73,013 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "12 layers with D=1472, 6 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1472,
    "layers": 12,
    "heads": 6,
    "vocab": 384
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "T5ForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 6 heads",
        "detail": "D=1472 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "byt5-small Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "byt5-small Live Walkthrough",
    "focusSummary": "Traces byt5-small across Sequence-to-Sequence Encoder-Decoder (12 layers, D=1472).",
    "stageNarrations": {}
  }
})
