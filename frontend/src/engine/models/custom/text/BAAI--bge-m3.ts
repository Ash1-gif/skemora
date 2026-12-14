import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "BAAI/bge-m3",
  "archKey": "baai_bge_m3_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "BGE-M3",
  "paperOrFamily": "BAAI - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "BGE-M3 (BAAI/bge-m3) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaModel (24 layers, D=1024; 35,846,785 HF downloads).",
  "mechanisms": [
    "XLMRobertaModel backbone (xlm-roberta)",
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
    "vocab": 250002,
    "contextLength": 8194
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,194 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - XLMRobertaModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BGE-M3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BGE-M3 Live Walkthrough",
    "focusSummary": "Traces BGE-M3 across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
