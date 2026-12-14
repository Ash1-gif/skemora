import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "papluca/xlm-roberta-base-language-detection",
  "archKey": "papluca_xlm_roberta_base_language_detection_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P3",
  "displayName": "xlm-roberta-base-language-detection",
  "paperOrFamily": "papluca - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "xlm-roberta-base-language-detection (papluca/xlm-roberta-base-language-detection) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForSequenceClassification (12 layers, D=768; 102,260 HF downloads).",
  "mechanisms": [
    "XLMRobertaForSequenceClassification backbone (xlm-roberta)",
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
    "vocab": 250002,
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
        "detail": "D=768 - XLMRobertaForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "xlm-roberta-base-language-detection Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "xlm-roberta-base-language-detection Live Walkthrough",
    "focusSummary": "Traces xlm-roberta-base-language-detection across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
