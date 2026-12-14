import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "BAAI/bge-reranker-base",
  "archKey": "baai_bge_reranker_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "bge-reranker-base",
  "paperOrFamily": "BAAI - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "bge-reranker-base (BAAI/bge-reranker-base) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForSequenceClassification (12 layers, D=768; 1,271,740 HF downloads).",
  "mechanisms": [
    "XLMRobertaForSequenceClassification backbone (xlm-roberta)",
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
    "vocab": 250002,
    "contextLength": 514
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "514 tokens"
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
    "focusLabel": "bge-reranker-base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "bge-reranker-base Live Walkthrough",
    "focusSummary": "Traces bge-reranker-base across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
