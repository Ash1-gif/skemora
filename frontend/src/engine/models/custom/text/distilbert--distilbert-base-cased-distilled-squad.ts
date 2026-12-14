import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "distilbert/distilbert-base-cased-distilled-squad",
  "archKey": "distilbert_distilbert_base_cased_distilled_squad_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "distilbert-base-cased-distilled-squad",
  "paperOrFamily": "distilbert - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "distilbert-base-cased-distilled-squad (distilbert/distilbert-base-cased-distilled-squad) implements Bidirectional Encoder (Post-LN / Classic) via DistilBertForQuestionAnswering (3 architectural stages, D=768; 127,237 HF downloads).",
  "mechanisms": [
    "DistilBertForQuestionAnswering backbone (distilbert)",
    "3 architectural stages with D=768",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 768,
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
        "title": "Bidirectional",
        "detail": "D=768 - DistilBertForQuestionAnswering"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "distilbert-base-cased-distilled-squad Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "distilbert-base-cased-distilled-squad Live Walkthrough",
    "focusSummary": "Traces distilbert-base-cased-distilled-squad across Bidirectional Encoder (Post-LN / Classic) (3 architectural stages, D=768).",
    "stageNarrations": {}
  }
})
