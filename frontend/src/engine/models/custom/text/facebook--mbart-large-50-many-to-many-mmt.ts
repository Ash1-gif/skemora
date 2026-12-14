import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/mbart-large-50-many-to-many-mmt",
  "archKey": "facebook_mbart_large_50_many_to_many_mmt_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P2",
  "displayName": "mBART-50",
  "paperOrFamily": "facebook - Sequence-to-Sequence Encoder-Decoder",
  "summary": "mBART-50 (facebook/mbart-large-50-many-to-many-mmt) implements Sequence-to-Sequence Encoder-Decoder via MBartForConditionalGeneration (12 layers, D=1024; 293,325 HF downloads).",
  "mechanisms": [
    "MBartForConditionalGeneration backbone (mbart)",
    "12 layers with D=1024, 16 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 12,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 250054,
    "contextLength": 1024
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,024 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 16 heads",
        "detail": "D=1024 - MBartForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "mBART-50 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "mBART-50 Live Walkthrough",
    "focusSummary": "Traces mBART-50 across Sequence-to-Sequence Encoder-Decoder (12 layers, D=1024).",
    "stageNarrations": {}
  }
})
