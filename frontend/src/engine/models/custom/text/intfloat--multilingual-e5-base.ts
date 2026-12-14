import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "intfloat/multilingual-e5-base",
  "archKey": "intfloat_multilingual_e5_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "multilingual-e5-base",
  "paperOrFamily": "intfloat - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "multilingual-e5-base (intfloat/multilingual-e5-base) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaModel (12 layers, D=768; 5,064,213 HF downloads).",
  "mechanisms": [
    "XLMRobertaModel backbone (xlm-roberta)",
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
        "detail": "D=768 - XLMRobertaModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "multilingual-e5-base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "multilingual-e5-base Live Walkthrough",
    "focusSummary": "Traces multilingual-e5-base across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
