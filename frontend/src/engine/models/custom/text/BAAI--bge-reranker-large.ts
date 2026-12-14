import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "BAAI/bge-reranker-large",
  "archKey": "baai_bge_reranker_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "BGE-Reranker-Large / Cross-Encoders",
  "paperOrFamily": "BAAI - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "BGE-Reranker-Large / Cross-Encoders (BAAI/bge-reranker-large) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForSequenceClassification (24 layers, D=1024; 1,823,543 HF downloads).",
  "mechanisms": [
    "XLMRobertaForSequenceClassification backbone (xlm-roberta)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - XLMRobertaForSequenceClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BGE-Reranker-Large / Cross-Encoders Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BGE-Reranker-Large / Cross-Encoders Live Walkthrough",
    "focusSummary": "Traces BGE-Reranker-Large / Cross-Encoders across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
