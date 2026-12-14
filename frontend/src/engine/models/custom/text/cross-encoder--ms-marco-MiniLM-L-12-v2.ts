import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "cross-encoder/ms-marco-MiniLM-L-12-v2",
  "archKey": "cross_encoder_ms_marco_minilm_l_12_v2_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "ms-marco-MiniLM-L-12-v2",
  "paperOrFamily": "cross-encoder - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "ms-marco-MiniLM-L-12-v2 (cross-encoder/ms-marco-MiniLM-L-12-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertForSequenceClassification (12 layers, D=384; 1,066,011 HF downloads).",
  "mechanisms": [
    "BertForSequenceClassification backbone (bert)",
    "12 layers with D=384, 12 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 384,
    "layers": 12,
    "heads": 12,
    "intermediate": 1536,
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
        "detail": "D=384 - BertForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ms-marco-MiniLM-L-12-v2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ms-marco-MiniLM-L-12-v2 Live Walkthrough",
    "focusSummary": "Traces ms-marco-MiniLM-L-12-v2 across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=384).",
    "stageNarrations": {}
  }
})
