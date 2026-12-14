import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/trocr-large-printed",
  "archKey": "microsoft_trocr_large_printed_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.vision_encoder_decoder",
  "priority": "P2",
  "displayName": "TrOCR Large Printed",
  "paperOrFamily": "microsoft - Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)",
  "summary": "TrOCR Large Printed (microsoft/trocr-large-printed) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via VisionEncoderDecoderModel (3 architectural stages, multi-stage latent tensor pipeline; 126,511 HF downloads).",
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
    "focusLabel": "TrOCR Large Printed Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "TrOCR Large Printed Live Walkthrough",
    "focusSummary": "Traces TrOCR Large Printed across Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
