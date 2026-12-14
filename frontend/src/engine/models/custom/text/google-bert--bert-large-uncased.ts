import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google-bert/bert-large-uncased",
  "archKey": "google_bert_bert_large_uncased_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "BERT Large Uncased",
  "paperOrFamily": "google-bert - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "BERT Large Uncased (google-bert/bert-large-uncased) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (24 layers, D=1024; 789,549 HF downloads).",
  "mechanisms": [
    "BertForMaskedLM backbone (bert)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - BertForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BERT Large Uncased Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BERT Large Uncased Live Walkthrough",
    "focusSummary": "Traces BERT Large Uncased across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
