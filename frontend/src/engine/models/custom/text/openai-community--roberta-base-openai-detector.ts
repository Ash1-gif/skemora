import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai-community/roberta-base-openai-detector",
  "archKey": "openai_community_roberta_base_openai_detector_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "roberta-base-openai-detector",
  "paperOrFamily": "openai-community - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "roberta-base-openai-detector (openai-community/roberta-base-openai-detector) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForSequenceClassification (12 layers, D=768; 152,522 HF downloads).",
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
    "focusLabel": "roberta-base-openai-detector Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "roberta-base-openai-detector Live Walkthrough",
    "focusSummary": "Traces roberta-base-openai-detector across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
