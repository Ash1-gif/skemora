import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/m2m100_418M",
  "archKey": "facebook_m2m100_418m_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P2",
  "displayName": "m2m100_418M",
  "paperOrFamily": "facebook - Sequence-to-Sequence Encoder-Decoder",
  "summary": "m2m100_418M (facebook/m2m100_418M) implements Sequence-to-Sequence Encoder-Decoder via M2M100ForConditionalGeneration (12 layers, D=1024; 219,220 HF downloads).",
  "mechanisms": [
    "M2M100ForConditionalGeneration backbone (m2m_100)",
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
    "vocab": 128112,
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
        "detail": "D=1024 - M2M100ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "m2m100_418M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "m2m100_418M Live Walkthrough",
    "focusSummary": "Traces m2m100_418M across Sequence-to-Sequence Encoder-Decoder (12 layers, D=1024).",
    "stageNarrations": {}
  }
})
