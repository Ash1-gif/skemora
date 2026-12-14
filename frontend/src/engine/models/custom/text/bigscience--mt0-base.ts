import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "bigscience/mt0-base",
  "archKey": "bigscience_mt0_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P4",
  "displayName": "mt0-base",
  "paperOrFamily": "bigscience - Sequence-to-Sequence Encoder-Decoder",
  "summary": "mt0-base (bigscience/mt0-base) implements Sequence-to-Sequence Encoder-Decoder via MT5ForConditionalGeneration (12 layers, D=768; 2,178 HF downloads).",
  "mechanisms": [
    "MT5ForConditionalGeneration backbone (mt5)",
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
    "vocab": 250112
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "MT5ForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - MT5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "mt0-base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "mt0-base Live Walkthrough",
    "focusSummary": "Traces mt0-base across Sequence-to-Sequence Encoder-Decoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
