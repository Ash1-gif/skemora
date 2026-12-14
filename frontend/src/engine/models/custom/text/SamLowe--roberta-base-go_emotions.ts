import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "SamLowe/roberta-base-go_emotions",
  "archKey": "samlowe_roberta_base_go_emotions_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "roberta-base-go_emotions",
  "paperOrFamily": "SamLowe - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "roberta-base-go_emotions (SamLowe/roberta-base-go_emotions) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForSequenceClassification (12 layers, D=768; 167,796 HF downloads).",
  "mechanisms": [
    "RobertaForSequenceClassification backbone (roberta)",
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
    "vocab": 50265,
    "contextLength": 514
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "514 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - RobertaForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "roberta-base-go_emotions Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "roberta-base-go_emotions Live Walkthrough",
    "focusSummary": "Traces roberta-base-go_emotions across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
