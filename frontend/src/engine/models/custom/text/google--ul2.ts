import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/ul2",
  "archKey": "google_ul2_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P5",
  "displayName": "UL2 (20B)",
  "paperOrFamily": "google - Sequence-to-Sequence Encoder-Decoder",
  "summary": "UL2 (20B) (google/ul2) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (32 layers, D=4096; 1,319 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "32 layers with D=4096, 16 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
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
        "title": "32 layers / 16 heads",
        "detail": "D=4096 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "UL2 (20B) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "UL2 (20B) Live Walkthrough",
    "focusSummary": "Traces UL2 (20B) across Sequence-to-Sequence Encoder-Decoder (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
