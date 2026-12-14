import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "dslim/bert-base-NER",
  "archKey": "dslim_bert_base_ner_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "bert-base-NER",
  "paperOrFamily": "dslim - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "bert-base-NER (dslim/bert-base-NER) implements Bidirectional Encoder (Post-LN / Classic) via BertForTokenClassification (12 layers, D=768; 1,071,843 HF downloads).",
  "mechanisms": [
    "BertForTokenClassification backbone (bert)",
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
        "detail": "D=768 - BertForTokenClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "bert-base-NER Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "bert-base-NER Live Walkthrough",
    "focusSummary": "Traces bert-base-NER across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
