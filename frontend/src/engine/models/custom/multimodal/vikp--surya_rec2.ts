import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "vikp/surya_rec2",
  "archKey": "vikp_surya_rec2_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.vision_encoder_decoder",
  "priority": "P3",
  "displayName": "Surya OCR",
  "paperOrFamily": "vikp - Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)",
  "summary": "Surya OCR (vikp/surya_rec2) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via OCREncoderDecoderModel (12 layers, D=1280; 36,998 HF downloads).",
  "mechanisms": [
    "OCREncoderDecoderModel backbone (vision-encoder-decoder)",
    "12 layers with D=1280, 16 heads",
    "Subfamily family grammar: Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 12,
    "heads": 16,
    "kvHeads": 4,
    "intermediate": 5120,
    "vocab": 256
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "OCREncoderDecoderModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 16 heads (4 KV)",
        "detail": "D=1280 - OCREncoderDecoderModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Surya OCR Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Surya OCR Live Walkthrough",
    "focusSummary": "Traces Surya OCR across Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) (12 layers, D=1280).",
    "stageNarrations": {}
  }
})
