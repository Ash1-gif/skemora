import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "vikp/texify",
  "archKey": "vikp_texify_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.vision_encoder_decoder",
  "priority": "P3",
  "displayName": "Texify",
  "paperOrFamily": "vikp - Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)",
  "summary": "Texify (vikp/texify) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via VisionEncoderDecoderModel (3 architectural stages, multi-stage latent tensor pipeline; 27,620 HF downloads).",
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
    "focusLabel": "Texify Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Texify Live Walkthrough",
    "focusSummary": "Traces Texify across Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
