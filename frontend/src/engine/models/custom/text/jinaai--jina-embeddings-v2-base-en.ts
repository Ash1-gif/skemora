import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "jinaai/jina-embeddings-v2-base-en",
  "archKey": "jinaai_jina_embeddings_v2_base_en_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "jina-embeddings-v2-base-en",
  "paperOrFamily": "jinaai - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "jina-embeddings-v2-base-en (jinaai/jina-embeddings-v2-base-en) implements Bidirectional Encoder (Post-LN / Classic) via JinaBertForMaskedLM (12 layers, D=768; 318,797 HF downloads).",
  "mechanisms": [
    "JinaBertForMaskedLM backbone (bert)",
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
    "vocab": 30528,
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
        "detail": "D=768 - JinaBertForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "jina-embeddings-v2-base-en Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "jina-embeddings-v2-base-en Live Walkthrough",
    "focusSummary": "Traces jina-embeddings-v2-base-en across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
