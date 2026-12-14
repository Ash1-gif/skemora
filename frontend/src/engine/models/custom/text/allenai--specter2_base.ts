import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/specter2_base",
  "archKey": "allenai_specter2_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "SPECTER2 Base",
  "paperOrFamily": "allenai - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "SPECTER2 Base (allenai/specter2_base) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 1,012,371 HF downloads).",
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
    "vocab": 31090,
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
    "focusLabel": "SPECTER2 Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SPECTER2 Base Live Walkthrough",
    "focusSummary": "Traces SPECTER2 Base across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
