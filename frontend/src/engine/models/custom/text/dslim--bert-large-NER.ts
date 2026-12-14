import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "dslim/bert-large-NER",
  "archKey": "dslim_bert_large_ner_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "bert-large-NER",
  "paperOrFamily": "dslim - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "bert-large-NER (dslim/bert-large-NER) implements Bidirectional Encoder (Post-LN / Classic) via BertForTokenClassification (24 layers, D=1024; 161,572 HF downloads).",
  "mechanisms": [
    "BertForTokenClassification backbone (bert)",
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - BertForTokenClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "bert-large-NER Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "bert-large-NER Live Walkthrough",
    "focusSummary": "Traces bert-large-NER across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
