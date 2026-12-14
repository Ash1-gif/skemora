import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "intfloat/multilingual-e5-large",
  "archKey": "intfloat_multilingual_e5_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "Multilingual E5 Large",
  "paperOrFamily": "intfloat - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "Multilingual E5 Large (intfloat/multilingual-e5-large) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaModel (24 layers, D=1024; 8,074,553 HF downloads).",
  "mechanisms": [
    "XLMRobertaModel backbone (xlm-roberta)",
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - XLMRobertaModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Multilingual E5 Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Multilingual E5 Large Live Walkthrough",
    "focusSummary": "Traces Multilingual E5 Large across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
