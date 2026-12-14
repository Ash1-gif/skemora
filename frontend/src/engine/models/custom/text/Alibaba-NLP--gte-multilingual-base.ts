import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Alibaba-NLP/gte-multilingual-base",
  "archKey": "alibaba_nlp_gte_multilingual_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_rope",
  "priority": "P0",
  "displayName": "GTE Multilingual Base",
  "paperOrFamily": "Alibaba-NLP - Bidirectional RoPE Encoder",
  "summary": "GTE Multilingual Base (Alibaba-NLP/gte-multilingual-base) implements Bidirectional RoPE Encoder via GteModel (12 layers, D=768; 13,273,163 HF downloads).",
  "mechanisms": [
    "GteModel backbone (gte)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Bidirectional RoPE Encoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 250048,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - GteModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GTE Multilingual Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GTE Multilingual Base Live Walkthrough",
    "focusSummary": "Traces GTE Multilingual Base across Bidirectional RoPE Encoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
