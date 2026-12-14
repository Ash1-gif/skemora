import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "BAAI/bge-small-en-v1.5",
  "archKey": "baai_bge_small_en_v1_5_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "BGE Small EN v1.5",
  "paperOrFamily": "BAAI - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "BGE Small EN v1.5 (BAAI/bge-small-en-v1.5) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=384; 39,249,446 HF downloads).",
  "mechanisms": [
    "BertModel backbone (bert)",
    "12 layers with D=384, 12 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 384,
    "layers": 12,
    "heads": 12,
    "intermediate": 1536,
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
        "title": "12 layers / 12 heads",
        "detail": "D=384 - BertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BGE Small EN v1.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BGE Small EN v1.5 Live Walkthrough",
    "focusSummary": "Traces BGE Small EN v1.5 across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=384).",
    "stageNarrations": {}
  }
})
