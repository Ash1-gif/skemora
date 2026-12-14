import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sentence-transformers/all-MiniLM-L6-v2",
  "archKey": "sentence_transformers_all_minilm_l6_v2_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "all-MiniLM / all-mpnet / BGE-v1.5 / E5 (Sentence-Transformers)",
  "paperOrFamily": "sentence-transformers - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "all-MiniLM / all-mpnet / BGE-v1.5 / E5 (Sentence-Transformers) (sentence-transformers/all-MiniLM-L6-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (6 layers, D=384; 148,250,259 HF downloads).",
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
    "focusLabel": "all-MiniLM / all-mpnet / BGE-v1.5 / E5 (Sentence-Transformers) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "all-MiniLM / all-mpnet / BGE-v1.5 / E5 (Sentence-Transformers) Live Walkthrough",
    "focusSummary": "Traces all-MiniLM / all-mpnet / BGE-v1.5 / E5 (Sentence-Transformers) across Bidirectional Encoder (Post-LN / Classic) (6 layers, D=384).",
    "stageNarrations": {}
  }
})
