import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sentence-transformers/all-mpnet-base-v2",
  "archKey": "sentence_transformers_all_mpnet_base_v2_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "all-mpnet-base-v2",
  "paperOrFamily": "sentence-transformers - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "all-mpnet-base-v2 (sentence-transformers/all-mpnet-base-v2) implements Bidirectional Encoder (Post-LN / Classic) via MPNetForMaskedLM (12 layers, D=768; 17,212,909 HF downloads).",
  "mechanisms": [
    "MPNetForMaskedLM backbone (mpnet)",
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
    "vocab": 30527,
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
        "detail": "D=768 - MPNetForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "all-mpnet-base-v2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "all-mpnet-base-v2 Live Walkthrough",
    "focusSummary": "Traces all-mpnet-base-v2 across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
