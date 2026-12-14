import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/scibert_scivocab_uncased",
  "archKey": "allenai_scibert_scivocab_uncased_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "SciBERT",
  "paperOrFamily": "allenai - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "SciBERT (allenai/scibert_scivocab_uncased) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 270,191 HF downloads).",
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
        "detail": "D=768 - Bidirectional Encoder"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SciBERT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SciBERT Live Walkthrough",
    "focusSummary": "Traces SciBERT across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
