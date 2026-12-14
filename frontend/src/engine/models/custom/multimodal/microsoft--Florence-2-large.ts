import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/Florence-2-large",
  "archKey": "microsoft_florence_2_large_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.vision_encoder_decoder",
  "priority": "P2",
  "displayName": "Florence-2 Large",
  "paperOrFamily": "microsoft - Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)",
  "summary": "Florence-2 Large (microsoft/Florence-2-large) implements Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) via Florence2ForConditionalGeneration (12 layers, D=1024; 232,664 HF downloads).",
  "mechanisms": [
    "Florence2ForConditionalGeneration backbone (florence2)",
    "12 layers with D=1024, 8 heads",
    "Subfamily family grammar: Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 12,
    "heads": 8,
    "intermediate": 4096,
    "vocab": 51289,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 8 heads",
        "detail": "D=1024 - Florence2ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Florence-2 Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Florence-2 Large Live Walkthrough",
    "focusSummary": "Traces Florence-2 Large across Vision-to-Seq2Seq Encoder-Decoder (Florence-2 / Donut / TrOCR) (12 layers, D=1024).",
    "stageNarrations": {}
  }
})
