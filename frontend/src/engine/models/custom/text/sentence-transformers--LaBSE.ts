import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sentence-transformers/LaBSE",
  "archKey": "sentence_transformers_labse_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "LaBSE",
  "paperOrFamily": "sentence-transformers - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "LaBSE (sentence-transformers/LaBSE) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 921,628 HF downloads).",
  "mechanisms": [
    "BertModel backbone (bert)",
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
    "vocab": 501153,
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
        "detail": "D=768 - BertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "LaBSE Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "LaBSE Live Walkthrough",
    "focusSummary": "Traces LaBSE across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
