import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ctheodoris/Geneformer",
  "archKey": "ctheodoris_geneformer_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P5",
  "displayName": "Geneformer",
  "paperOrFamily": "ctheodoris - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "Geneformer (ctheodoris/Geneformer) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (18 layers, D=1152; 1,619 HF downloads).",
  "mechanisms": [
    "BertForMaskedLM backbone (bert)",
    "18 layers with D=1152, 18 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1152,
    "layers": 18,
    "heads": 18,
    "intermediate": 4608,
    "vocab": 20275,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "18 layers / 18 heads",
        "detail": "D=1152 - BertForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Geneformer Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Geneformer Live Walkthrough",
    "focusSummary": "Traces Geneformer across Bidirectional Encoder (Post-LN / Classic) (18 layers, D=1152).",
    "stageNarrations": {}
  }
})
