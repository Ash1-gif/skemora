import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google-bert/bert-base-uncased",
  "archKey": "google_bert_bert_base_uncased_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "BERT Base Uncased",
  "paperOrFamily": "google-bert - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "BERT Base Uncased (google-bert/bert-base-uncased) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (12 layers, D=768; 29,376,466 HF downloads).",
  "mechanisms": [
    "BertForMaskedLM backbone (bert)",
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
        "detail": "D=768 - BertForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BERT Base Uncased Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BERT Base Uncased Live Walkthrough",
    "focusSummary": "Traces BERT Base Uncased across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
