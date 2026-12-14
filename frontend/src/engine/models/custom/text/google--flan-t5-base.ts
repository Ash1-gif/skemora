import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/flan-t5-base",
  "archKey": "google_flan_t5_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P1",
  "displayName": "Flan-T5 Base",
  "paperOrFamily": "google - Sequence-to-Sequence Encoder-Decoder",
  "summary": "Flan-T5 Base (google/flan-t5-base) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=768; 903,246 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Flan-T5 Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Flan-T5 Base Live Walkthrough",
    "focusSummary": "Traces Flan-T5 Base across Sequence-to-Sequence Encoder-Decoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
