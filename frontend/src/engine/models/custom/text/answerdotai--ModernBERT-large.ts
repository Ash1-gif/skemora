import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "answerdotai/ModernBERT-large",
  "archKey": "answerdotai_modernbert_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_rope",
  "priority": "P2",
  "displayName": "ModernBERT Large",
  "paperOrFamily": "answerdotai - Bidirectional RoPE Encoder",
  "summary": "ModernBERT Large (answerdotai/ModernBERT-large) implements Bidirectional RoPE Encoder via ModernBertForMaskedLM (28 layers, D=1024; 480,215 HF downloads).",
  "mechanisms": [
    "ModernBertForMaskedLM backbone (modernbert)",
    "28 layers with D=1024, 16 heads",
    "Subfamily family grammar: Bidirectional RoPE Encoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 28,
    "heads": 16,
    "intermediate": 2624,
    "vocab": 50368,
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
        "title": "28 layers / 16 heads",
        "detail": "D=1024 - ModernBertForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ModernBERT Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ModernBERT Large Live Walkthrough",
    "focusSummary": "Traces ModernBERT Large across Bidirectional RoPE Encoder (28 layers, D=1024).",
    "stageNarrations": {}
  }
})
