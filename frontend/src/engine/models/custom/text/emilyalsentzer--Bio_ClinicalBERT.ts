import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "emilyalsentzer/Bio_ClinicalBERT",
  "archKey": "emilyalsentzer_bio_clinicalbert_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "ClinicalBERT",
  "paperOrFamily": "emilyalsentzer - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "ClinicalBERT (emilyalsentzer/Bio_ClinicalBERT) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 2,337,316 HF downloads).",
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
    "focusLabel": "ClinicalBERT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ClinicalBERT Live Walkthrough",
    "focusSummary": "Traces ClinicalBERT across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
