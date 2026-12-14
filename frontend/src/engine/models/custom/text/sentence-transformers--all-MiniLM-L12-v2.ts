import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sentence-transformers/all-MiniLM-L12-v2",
  "archKey": "sentence_transformers_all_minilm_l12_v2_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "all-MiniLM-L12-v2",
  "paperOrFamily": "sentence-transformers - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "all-MiniLM-L12-v2 (sentence-transformers/all-MiniLM-L12-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=384; 2,627,426 HF downloads).",
  "mechanisms": [
    "BertModel backbone (bert)",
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
        "detail": "D=384 - BertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "all-MiniLM-L12-v2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "all-MiniLM-L12-v2 Live Walkthrough",
    "focusSummary": "Traces all-MiniLM-L12-v2 across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=384).",
    "stageNarrations": {}
  }
})
