import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Alibaba-NLP/gte-large-en-v1.5",
  "archKey": "alibaba_nlp_gte_large_en_v1_5_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_rope",
  "priority": "P1",
  "displayName": "GTE Large EN v1.5",
  "paperOrFamily": "Alibaba-NLP - Bidirectional RoPE Encoder",
  "summary": "GTE Large EN v1.5 (Alibaba-NLP/gte-large-en-v1.5) implements Bidirectional RoPE Encoder via GteModel (24 layers, D=1024; 3,245,825 HF downloads).",
  "mechanisms": [
    "GteModel backbone (gte)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Bidirectional RoPE Encoder"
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
        "detail": "D=1024 - GteModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GTE Large EN v1.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GTE Large EN v1.5 Live Walkthrough",
    "focusSummary": "Traces GTE Large EN v1.5 across Bidirectional RoPE Encoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
