import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/codebert-base",
  "archKey": "microsoft_codebert_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "codebert-base",
  "paperOrFamily": "microsoft - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "codebert-base (microsoft/codebert-base) implements Bidirectional Encoder (Post-LN / Classic) via RobertaModel (12 layers, D=768; 151,016 HF downloads).",
  "mechanisms": [
    "RobertaModel backbone (roberta)",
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
    "vocab": 50265,
    "contextLength": 514
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "514 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - RobertaModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "codebert-base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "codebert-base Live Walkthrough",
    "focusSummary": "Traces codebert-base across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
