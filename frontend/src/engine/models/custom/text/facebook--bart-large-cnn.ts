import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/bart-large-cnn",
  "archKey": "facebook_bart_large_cnn_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P1",
  "displayName": "BART Large CNN",
  "paperOrFamily": "facebook - Sequence-to-Sequence Encoder-Decoder",
  "summary": "BART Large CNN (facebook/bart-large-cnn) implements Sequence-to-Sequence Encoder-Decoder via BartForConditionalGeneration (12 layers, D=1024; 1,002,280 HF downloads).",
  "mechanisms": [
    "BartForConditionalGeneration backbone (bart)",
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
    "vocab": 50264,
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
        "detail": "D=1024 - BartForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BART Large CNN Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BART Large CNN Live Walkthrough",
    "focusSummary": "Traces BART Large CNN across Sequence-to-Sequence Encoder-Decoder (12 layers, D=1024).",
    "stageNarrations": {}
  }
})
