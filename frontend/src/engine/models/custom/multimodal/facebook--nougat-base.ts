import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/nougat-base",
  "archKey": "facebook_nougat_base_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.vision_encoder_decoder",
  "priority": "P4",
  "displayName": "Nougat",
  "paperOrFamily": "facebook - Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)",
  "summary": "Nougat (facebook/nougat-base) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via VisionEncoderDecoderModel (3 architectural stages, multi-stage latent tensor pipeline; 4,346 HF downloads).",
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
    "focusLabel": "Nougat Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Nougat Live Walkthrough",
    "focusSummary": "Traces Nougat across Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
