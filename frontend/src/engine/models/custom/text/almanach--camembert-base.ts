import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "almanach/camembert-base",
  "archKey": "almanach_camembert_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "CamemBERT",
  "paperOrFamily": "almanach - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "CamemBERT (almanach/camembert-base) implements Bidirectional Encoder (Post-LN / Classic) via CamembertForMaskedLM (12 layers, D=768; 915,210 HF downloads).",
  "mechanisms": [
    "CamembertForMaskedLM backbone (camembert)",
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
    "vocab": 32005,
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
        "detail": "D=768 - CamembertForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "CamemBERT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "CamemBERT Live Walkthrough",
    "focusSummary": "Traces CamemBERT across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
