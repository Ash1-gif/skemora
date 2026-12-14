import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/bart-large",
  "archKey": "facebook_bart_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "BART Large",
  "paperOrFamily": "facebook - Sequence-to-Sequence Encoder-Decoder",
  "summary": "BART Large (facebook/bart-large) implements Sequence-to-Sequence Encoder-Decoder via BartModel (12 layers, D=1024; 48,753 HF downloads).",
  "mechanisms": [
    "BartModel backbone (bart)",
    "12 layers with D=1024, 16 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 12,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 50265,
    "contextLength": 1024
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,024 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 16 heads",
        "detail": "D=1024 - BartModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BART Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BART Large Live Walkthrough",
    "focusSummary": "Traces BART Large across Sequence-to-Sequence Encoder-Decoder (12 layers, D=1024).",
    "stageNarrations": {}
  }
})
