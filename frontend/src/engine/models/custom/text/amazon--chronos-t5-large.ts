import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "amazon/chronos-t5-large",
  "archKey": "amazon_chronos_t5_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "Amazon Chronos T5 Large",
  "paperOrFamily": "amazon - Sequence-to-Sequence Encoder-Decoder",
  "summary": "Amazon Chronos T5 Large (amazon/chronos-t5-large) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=1024; 32,639 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "vocab": 4096,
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Amazon Chronos T5 Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Amazon Chronos T5 Large Live Walkthrough",
    "focusSummary": "Traces Amazon Chronos T5 Large across Sequence-to-Sequence Encoder-Decoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
