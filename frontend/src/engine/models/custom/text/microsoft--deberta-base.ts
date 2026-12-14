import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/deberta-base",
  "archKey": "microsoft_deberta_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P3",
  "displayName": "deberta-base",
  "paperOrFamily": "microsoft - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "deberta-base (microsoft/deberta-base) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 35,424 HF downloads).",
  "mechanisms": [
    "Bidirectional Encoder backbone (deberta)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 50265,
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
        "detail": "D=768 - Bidirectional Encoder"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "deberta-base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "deberta-base Live Walkthrough",
    "focusSummary": "Traces deberta-base across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
