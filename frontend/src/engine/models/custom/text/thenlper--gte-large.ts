import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "thenlper/gte-large",
  "archKey": "thenlper_gte_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "gte-large",
  "paperOrFamily": "thenlper - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "gte-large (thenlper/gte-large) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (24 layers, D=1024; 271,342 HF downloads).",
  "mechanisms": [
    "BertModel backbone (bert)",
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - BertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "gte-large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "gte-large Live Walkthrough",
    "focusSummary": "Traces gte-large across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
