import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "colbert-ir/colbertv2.0",
  "archKey": "colbert_ir_colbertv2_0_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "ColBERT v2",
  "paperOrFamily": "colbert-ir - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "ColBERT v2 (colbert-ir/colbertv2.0) implements Bidirectional Encoder (Post-LN / Classic) via HF_ColBERT (12 layers, D=768; 950,409 HF downloads).",
  "mechanisms": [
    "HF_ColBERT backbone (bert)",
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - HF_ColBERT"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ColBERT v2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ColBERT v2 Live Walkthrough",
    "focusSummary": "Traces ColBERT v2 across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
