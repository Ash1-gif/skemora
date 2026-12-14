import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google-bert/bert-base-multilingual-cased",
  "archKey": "google_bert_bert_base_multilingual_cased_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "bert-base-multilingual-cased",
  "paperOrFamily": "google-bert - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "bert-base-multilingual-cased (google-bert/bert-base-multilingual-cased) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (12 layers, D=768; 1,703,246 HF downloads).",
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
    "vocab": 119547,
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
    "focusLabel": "bert-base-multilingual-cased Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "bert-base-multilingual-cased Live Walkthrough",
    "focusSummary": "Traces bert-base-multilingual-cased across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
