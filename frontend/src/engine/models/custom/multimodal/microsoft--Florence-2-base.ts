import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/Florence-2-base",
  "archKey": "microsoft_florence_2_base_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.vision_encoder_decoder",
  "priority": "P0",
  "displayName": "Florence-2 Base",
  "paperOrFamily": "microsoft - Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)",
  "summary": "Florence-2 Base (microsoft/Florence-2-base) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via Florence2ForConditionalGeneration (6 layers, D=768; 14,805,383 HF downloads).",
  "mechanisms": [
    "Florence2ForConditionalGeneration backbone (florence2)",
    "6 layers with D=768, 4 heads",
    "Subfamily family grammar: Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 6,
    "heads": 4,
    "intermediate": 3072,
    "vocab": 51289,
    "contextLength": 1024
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,024 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "6 layers / 4 heads",
        "detail": "D=768 - Florence2ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Florence-2 Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Florence-2 Base Live Walkthrough",
    "focusSummary": "Traces Florence-2 Base across Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) (6 layers, D=768).",
    "stageNarrations": {}
  }
})
