import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "dmis-lab/biobert-v1.1",
  "archKey": "dmis_lab_biobert_v1_1_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P4",
  "displayName": "BioBERT",
  "paperOrFamily": "dmis-lab - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "BioBERT (dmis-lab/biobert-v1.1) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 11,370 HF downloads).",
  "mechanisms": [
    "BertModel backbone (bert)",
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
        "detail": "D=768 - BertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "BioBERT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "BioBERT Live Walkthrough",
    "focusSummary": "Traces BioBERT across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
