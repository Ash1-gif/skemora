import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/flan-t5-xxl",
  "archKey": "google_flan_t5_xxl_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P4",
  "displayName": "Flan-T5 XXL",
  "paperOrFamily": "google - Sequence-to-Sequence Encoder-Decoder",
  "summary": "Flan-T5 XXL (google/flan-t5-xxl) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=4096; 7,614 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "24 layers with D=4096, 64 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 24,
    "heads": 64,
    "vocab": 32128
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
        "title": "24 layers / 64 heads",
        "detail": "D=4096 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Flan-T5 XXL Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Flan-T5 XXL Live Walkthrough",
    "focusSummary": "Traces Flan-T5 XXL across Sequence-to-Sequence Encoder-Decoder (24 layers, D=4096).",
    "stageNarrations": {}
  }
})
