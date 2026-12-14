import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google-t5/t5-small",
  "archKey": "google_t5_t5_small_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P0",
  "displayName": "T5 Small",
  "paperOrFamily": "google-t5 - Sequence-to-Sequence Encoder-Decoder",
  "summary": "T5 Small (google-t5/t5-small) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (6 layers, D=512; 15,614,685 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "6 layers with D=512, 8 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 512,
    "layers": 6,
    "heads": 8,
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
        "title": "6 layers / 8 heads",
        "detail": "D=512 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "T5 Small Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "T5 Small Live Walkthrough",
    "focusSummary": "Traces T5 Small across Sequence-to-Sequence Encoder-Decoder (6 layers, D=512).",
    "stageNarrations": {}
  }
})
