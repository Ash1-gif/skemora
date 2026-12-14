import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "jinaai/jina-embeddings-v3",
  "archKey": "jinaai_jina_embeddings_v3_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_rope",
  "priority": "P1",
  "displayName": "Jina Embeddings v3",
  "paperOrFamily": "jinaai - Bidirectional RoPE Encoder",
  "summary": "Jina Embeddings v3 (jinaai/jina-embeddings-v3) implements Bidirectional RoPE Encoder via XLMRobertaModel (24 layers, D=1024; 936,705 HF downloads).",
  "mechanisms": [
    "XLMRobertaModel backbone (encoder_only_rope)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Bidirectional RoPE Encoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 250002,
    "contextLength": 8194
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,194 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - XLMRobertaModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Jina Embeddings v3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Jina Embeddings v3 Live Walkthrough",
    "focusSummary": "Traces Jina Embeddings v3 across Bidirectional RoPE Encoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
