import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/trocr-base-handwritten",
  "archKey": "microsoft_trocr_base_handwritten_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.vision_encoder_decoder",
  "priority": "P3",
  "displayName": "trocr-base-handwritten",
  "paperOrFamily": "microsoft - Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)",
  "summary": "trocr-base-handwritten (microsoft/trocr-base-handwritten) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via VisionEncoderDecoderModel (3 architectural stages, multi-stage latent tensor pipeline; 91,053 HF downloads).",
  "mechanisms": [
    "VisionEncoderDecoderModel backbone (vision-encoder-decoder)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "VisionEncoderDecoderModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "Vision-to-Seq2Seq",
        "detail": "VisionEncoderDecoderModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "trocr-base-handwritten Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "trocr-base-handwritten Live Walkthrough",
    "focusSummary": "Traces trocr-base-handwritten across Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
