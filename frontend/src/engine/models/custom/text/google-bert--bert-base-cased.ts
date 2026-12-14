import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google-bert/bert-base-cased",
  "archKey": "google_bert_bert_base_cased_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "BERT Base Cased",
  "paperOrFamily": "google-bert - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "BERT Base Cased (google-bert/bert-base-cased) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (12 layers, D=768; 3,056,853 HF downloads).",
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
    "vocab": 28996,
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
    "focusLabel": "BERT Base Cased Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BERT Base Cased Live Walkthrough",
    "focusSummary": "Traces BERT Base Cased across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
