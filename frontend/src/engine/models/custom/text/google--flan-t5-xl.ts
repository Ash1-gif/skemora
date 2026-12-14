import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/flan-t5-xl",
  "archKey": "google_flan_t5_xl_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "flan-t5-xl",
  "paperOrFamily": "google - Sequence-to-Sequence Encoder-Decoder",
  "summary": "flan-t5-xl (google/flan-t5-xl) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=2048; 42,516 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "24 layers with D=2048, 32 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 24,
    "heads": 32,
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
        "title": "24 layers / 32 heads",
        "detail": "D=2048 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "flan-t5-xl Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "flan-t5-xl Live Walkthrough",
    "focusSummary": "Traces flan-t5-xl across Sequence-to-Sequence Encoder-Decoder (24 layers, D=2048).",
    "stageNarrations": {}
  }
})
