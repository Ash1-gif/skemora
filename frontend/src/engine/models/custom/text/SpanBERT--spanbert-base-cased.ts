import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "SpanBERT/spanbert-base-cased",
  "archKey": "spanbert_spanbert_base_cased_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P4",
  "displayName": "SpanBERT",
  "paperOrFamily": "SpanBERT - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "SpanBERT (SpanBERT/spanbert-base-cased) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 5,926 HF downloads).",
  "mechanisms": [
    "Bidirectional Encoder backbone (bert)",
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
    "vocab": 28996,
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
        "detail": "D=768 - Bidirectional Encoder"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SpanBERT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SpanBERT Live Walkthrough",
    "focusSummary": "Traces SpanBERT across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
