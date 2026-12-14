import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "albert/albert-base-v2",
  "archKey": "albert_albert_base_v2_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "ALBERT",
  "paperOrFamily": "albert - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "ALBERT (albert/albert-base-v2) implements Bidirectional Encoder (Post-LN / Classic) via AlbertForMaskedLM (12 layers, D=768; 500,370 HF downloads).",
  "mechanisms": [
    "AlbertForMaskedLM backbone (albert)",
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
    "vocab": 30000,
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
        "detail": "D=768 - AlbertForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ALBERT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ALBERT Live Walkthrough",
    "focusSummary": "Traces ALBERT across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
