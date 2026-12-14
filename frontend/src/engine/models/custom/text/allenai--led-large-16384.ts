import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/led-large-16384",
  "archKey": "allenai_led_large_16384_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P5",
  "displayName": "LED Large 16384",
  "paperOrFamily": "allenai - Sequence-to-Sequence Encoder-Decoder",
  "summary": "LED Large 16384 (allenai/led-large-16384) implements Sequence-to-Sequence Encoder-Decoder via LEDForConditionalGeneration (12 layers, D=1024; 1,109 HF downloads).",
  "mechanisms": [
    "LEDForConditionalGeneration backbone (led)",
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
    "vocab": 50265
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "LEDForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 16 heads",
        "detail": "D=1024 - LEDForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "LED Large 16384 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "LED Large 16384 Live Walkthrough",
    "focusSummary": "Traces LED Large 16384 across Sequence-to-Sequence Encoder-Decoder (12 layers, D=1024).",
    "stageNarrations": {}
  }
})
