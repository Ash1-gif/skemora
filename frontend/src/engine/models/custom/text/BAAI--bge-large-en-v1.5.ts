import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "BAAI/bge-large-en-v1.5",
  "archKey": "baai_bge_large_en_v1_5_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "BGE Large EN v1.5",
  "paperOrFamily": "BAAI - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "BGE Large EN v1.5 (BAAI/bge-large-en-v1.5) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (24 layers, D=1024; 17,620,835 HF downloads).",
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
    "focusLabel": "BGE Large EN v1.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BGE Large EN v1.5 Live Walkthrough",
    "focusSummary": "Traces BGE Large EN v1.5 across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
