import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "jinaai/jina-reranker-v2-base-multilingual",
  "archKey": "jinaai_jina_reranker_v2_base_multilingual_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_rope",
  "priority": "P2",
  "displayName": "Jina Reranker v2 Base Multilingual",
  "paperOrFamily": "jinaai - Bidirectional RoPE Encoder",
  "summary": "Jina Reranker v2 Base Multilingual (jinaai/jina-reranker-v2-base-multilingual) implements Bidirectional RoPE Encoder via XLMRobertaForSequenceClassification (12 layers, D=768; 708,322 HF downloads).",
  "mechanisms": [
    "XLMRobertaForSequenceClassification backbone (encoder_only_rope)",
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
    "vocab": 250002,
    "contextLength": 1026
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,026 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - XLMRobertaForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Jina Reranker v2 Base Multilingual Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Jina Reranker v2 Base Multilingual Live Walkthrough",
    "focusSummary": "Traces Jina Reranker v2 Base Multilingual across Bidirectional RoPE Encoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
