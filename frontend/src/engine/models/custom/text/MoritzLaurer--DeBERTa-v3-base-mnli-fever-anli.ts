import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "MoritzLaurer/DeBERTa-v3-base-mnli-fever-anli",
  "archKey": "moritzlaurer_deberta_v3_base_mnli_fever_anli_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "DeBERTa-v3-base-mnli-fever-anli",
  "paperOrFamily": "MoritzLaurer - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "DeBERTa-v3-base-mnli-fever-anli (MoritzLaurer/DeBERTa-v3-base-mnli-fever-anli) implements Bidirectional Encoder (Post-LN / Classic) via DebertaV2ForSequenceClassification (12 layers, D=768; 738,517 HF downloads).",
  "mechanisms": [
    "DebertaV2ForSequenceClassification backbone (deberta-v2)",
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
    "vocab": 128100,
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
        "detail": "D=768 - DebertaV2ForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "DeBERTa-v3-base-mnli-fever-anli Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "DeBERTa-v3-base-mnli-fever-anli Live Walkthrough",
    "focusSummary": "Traces DeBERTa-v3-base-mnli-fever-anli across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
