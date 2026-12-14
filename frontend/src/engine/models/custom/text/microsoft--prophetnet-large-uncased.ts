import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/prophetnet-large-uncased",
  "archKey": "microsoft_prophetnet_large_uncased_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P4",
  "displayName": "ProphetNet",
  "paperOrFamily": "microsoft - Sequence-to-Sequence Encoder-Decoder",
  "summary": "ProphetNet (microsoft/prophetnet-large-uncased) implements Sequence-to-Sequence Encoder-Decoder via ProphetNetForConditionalGeneration (3 architectural stages, D=1024; 3,266 HF downloads).",
  "mechanisms": [
    "ProphetNetForConditionalGeneration backbone (prophetnet)",
    "3 architectural stages with D=1024",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 1024,
    "intermediate": 4096,
    "vocab": 30522,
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
        "title": "Sequence-to-Sequence",
        "detail": "D=1024 - ProphetNetForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ProphetNet Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ProphetNet Live Walkthrough",
    "focusSummary": "Traces ProphetNet across Sequence-to-Sequence Encoder-Decoder (3 architectural stages, D=1024).",
    "stageNarrations": {}
  }
})
