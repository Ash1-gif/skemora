import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Salesforce/codet5-base",
  "archKey": "salesforce_codet5_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "codet5-base",
  "paperOrFamily": "Salesforce - Sequence-to-Sequence Encoder-Decoder",
  "summary": "codet5-base (Salesforce/codet5-base) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=768; 76,265 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "vocab": 32100,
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "codet5-base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "codet5-base Live Walkthrough",
    "focusSummary": "Traces codet5-base across Sequence-to-Sequence Encoder-Decoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
