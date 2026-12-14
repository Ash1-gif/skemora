import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nghuyong/ernie-2.0-base-en",
  "archKey": "nghuyong_ernie_2_0_base_en_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P5",
  "displayName": "ERNIE 2.0",
  "paperOrFamily": "nghuyong - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "ERNIE 2.0 (nghuyong/ernie-2.0-base-en) implements Bidirectional Encoder (Post-LN / Classic) via ErnieModel (12 layers, D=768; 631 HF downloads).",
  "mechanisms": [
    "ErnieModel backbone (ernie)",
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
    "vocab": 30522,
    "contextLength": 512
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "512 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - ErnieModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ERNIE 2.0 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ERNIE 2.0 Live Walkthrough",
    "focusSummary": "Traces ERNIE 2.0 across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
