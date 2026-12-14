import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "unitary/toxic-bert",
  "archKey": "unitary_toxic_bert_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P3",
  "displayName": "toxic-bert",
  "paperOrFamily": "unitary - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "toxic-bert (unitary/toxic-bert) implements Bidirectional Encoder (Post-LN / Classic) via BertForSequenceClassification (12 layers, D=768; 112,018 HF downloads).",
  "mechanisms": [
    "BertForSequenceClassification backbone (bert)",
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
        "detail": "D=768 - BertForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "toxic-bert Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "toxic-bert Live Walkthrough",
    "focusSummary": "Traces toxic-bert across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
