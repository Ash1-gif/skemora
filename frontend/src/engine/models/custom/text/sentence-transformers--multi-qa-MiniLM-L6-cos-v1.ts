import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sentence-transformers/multi-qa-MiniLM-L6-cos-v1",
  "archKey": "sentence_transformers_multi_qa_minilm_l6_cos_v1_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "multi-qa-MiniLM-L6-cos-v1",
  "paperOrFamily": "sentence-transformers - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "multi-qa-MiniLM-L6-cos-v1 (sentence-transformers/multi-qa-MiniLM-L6-cos-v1) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (6 layers, D=384; 818,829 HF downloads).",
  "mechanisms": [
    "BertModel backbone (bert)",
    "6 layers with D=384, 12 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 384,
    "layers": 6,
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
        "title": "6 layers / 12 heads",
        "detail": "D=384 - BertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "multi-qa-MiniLM-L6-cos-v1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "multi-qa-MiniLM-L6-cos-v1 Live Walkthrough",
    "focusSummary": "Traces multi-qa-MiniLM-L6-cos-v1 across Bidirectional Encoder (Post-LN / Classic) (6 layers, D=384).",
    "stageNarrations": {}
  }
})
