import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/mdeberta-v3-base",
  "archKey": "microsoft_mdeberta_v3_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "DeBERTa-v3 / mDeBERTa-v3",
  "paperOrFamily": "microsoft - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "DeBERTa-v3 / mDeBERTa-v3 (microsoft/mdeberta-v3-base) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 5,628,868 HF downloads).",
  "mechanisms": [
    "Bidirectional Encoder backbone (deberta-v2)",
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
    "vocab": 251000,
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
        "detail": "D=768 - Bidirectional Encoder"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeBERTa-v3 / mDeBERTa-v3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeBERTa-v3 / mDeBERTa-v3 Live Walkthrough",
    "focusSummary": "Traces DeBERTa-v3 / mDeBERTa-v3 across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
