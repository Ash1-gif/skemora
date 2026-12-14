import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/pix2struct-base",
  "archKey": "google_pix2struct_base_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.vision_encoder_decoder",
  "priority": "P4",
  "displayName": "Pix2Struct",
  "paperOrFamily": "google - Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)",
  "summary": "Pix2Struct (google/pix2struct-base) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via Pix2StructForConditionalGeneration (12 layers, D=768; 13,173 HF downloads).",
  "mechanisms": [
    "Pix2StructForConditionalGeneration backbone (pix2struct)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "vocab": 50244
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Pix2StructForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - Pix2StructForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Pix2Struct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Pix2Struct Live Walkthrough",
    "focusSummary": "Traces Pix2Struct across Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
