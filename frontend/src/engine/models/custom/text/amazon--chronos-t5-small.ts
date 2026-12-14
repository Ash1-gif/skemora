import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "amazon/chronos-t5-small",
  "archKey": "amazon_chronos_t5_small_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P2",
  "displayName": "Chronos T5 Small",
  "paperOrFamily": "amazon - Sequence-to-Sequence Encoder-Decoder",
  "summary": "Chronos T5 Small (amazon/chronos-t5-small) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (6 layers, D=512; 481,302 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "6 layers with D=512, 8 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 512,
    "layers": 6,
    "heads": 8,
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
        "title": "6 layers / 8 heads",
        "detail": "D=512 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Chronos T5 Small Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Chronos T5 Small Live Walkthrough",
    "focusSummary": "Traces Chronos T5 Small across Sequence-to-Sequence Encoder-Decoder (6 layers, D=512).",
    "stageNarrations": {}
  }
})
