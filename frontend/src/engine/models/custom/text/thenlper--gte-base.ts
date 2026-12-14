import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "thenlper/gte-base",
  "archKey": "thenlper_gte_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "gte-base",
  "paperOrFamily": "thenlper - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "gte-base (thenlper/gte-base) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 169,589 HF downloads).",
  "mechanisms": [
    "BertModel backbone (bert)",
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
        "detail": "D=768 - BertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "gte-base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "gte-base Live Walkthrough",
    "focusSummary": "Traces gte-base across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
