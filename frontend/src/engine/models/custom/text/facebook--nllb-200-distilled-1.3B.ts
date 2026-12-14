import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/nllb-200-distilled-1.3B",
  "archKey": "facebook_nllb_200_distilled_1_3b_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P2",
  "displayName": "NLLB-200 Distilled 1.3B",
  "paperOrFamily": "facebook - Sequence-to-Sequence Encoder-Decoder",
  "summary": "NLLB-200 Distilled 1.3B (facebook/nllb-200-distilled-1.3B) implements Sequence-to-Sequence Encoder-Decoder via M2M100ForConditionalGeneration (24 layers, D=1024; 214,015 HF downloads).",
  "mechanisms": [
    "M2M100ForConditionalGeneration backbone (m2m_100)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 8192,
    "vocab": 256206,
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - M2M100ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "NLLB-200 Distilled 1.3B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "NLLB-200 Distilled 1.3B Live Walkthrough",
    "focusSummary": "Traces NLLB-200 Distilled 1.3B across Sequence-to-Sequence Encoder-Decoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
