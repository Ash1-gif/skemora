import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "answerdotai/ModernBERT-base",
  "archKey": "answerdotai_modernbert_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_rope",
  "priority": "P1",
  "displayName": "ModernBERT Base",
  "paperOrFamily": "answerdotai - Bidirectional RoPE Encoder",
  "summary": "ModernBERT Base (answerdotai/ModernBERT-base) implements Bidirectional RoPE Encoder via ModernBertForMaskedLM (22 layers, D=768; 2,586,739 HF downloads).",
  "mechanisms": [
    "ModernBertForMaskedLM backbone (modernbert)",
    "22 layers with D=768, 12 heads",
    "Subfamily family grammar: Bidirectional RoPE Encoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 22,
    "heads": 12,
    "intermediate": 1152,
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
        "title": "22 layers / 12 heads",
        "detail": "D=768 - ModernBertForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ModernBERT Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ModernBERT Base Live Walkthrough",
    "focusSummary": "Traces ModernBERT Base across Bidirectional RoPE Encoder (22 layers, D=768).",
    "stageNarrations": {}
  }
})
