import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/deberta-v3-large",
  "archKey": "microsoft_deberta_v3_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "DeBERTa v3 Large",
  "paperOrFamily": "microsoft - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "DeBERTa v3 Large (microsoft/deberta-v3-large) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (24 layers, D=1024; 589,976 HF downloads).",
  "mechanisms": [
    "Bidirectional Encoder backbone (deberta-v2)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 128100,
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
        "detail": "D=1024 - Bidirectional Encoder"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeBERTa v3 Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeBERTa v3 Large Live Walkthrough",
    "focusSummary": "Traces DeBERTa v3 Large across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
