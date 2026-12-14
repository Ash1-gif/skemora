import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "dunzhang/stella_en_400M_v5",
  "archKey": "dunzhang_stella_en_400m_v5_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P3",
  "displayName": "stella_en_400M_v5",
  "paperOrFamily": "dunzhang - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "stella_en_400M_v5 (dunzhang/stella_en_400M_v5) implements Bidirectional Encoder (Post-LN / Classic) via NewModel (24 layers, D=1024; 68,091 HF downloads).",
  "mechanisms": [
    "NewModel backbone (new)",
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
    "vocab": 30528,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - NewModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "stella_en_400M_v5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "stella_en_400M_v5 Live Walkthrough",
    "focusSummary": "Traces stella_en_400M_v5 across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
