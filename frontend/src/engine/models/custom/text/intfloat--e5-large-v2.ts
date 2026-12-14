import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "intfloat/e5-large-v2",
  "archKey": "intfloat_e5_large_v2_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "E5 Large v2",
  "paperOrFamily": "intfloat - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "E5 Large v2 (intfloat/e5-large-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (24 layers, D=1024; 715,298 HF downloads).",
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
    "focusLabel": "E5 Large v2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "E5 Large v2 Live Walkthrough",
    "focusSummary": "Traces E5 Large v2 across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
