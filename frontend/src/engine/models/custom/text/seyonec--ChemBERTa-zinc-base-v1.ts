import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "seyonec/ChemBERTa-zinc-base-v1",
  "archKey": "seyonec_chemberta_zinc_base_v1_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P3",
  "displayName": "ChemBERTa",
  "paperOrFamily": "seyonec - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "ChemBERTa (seyonec/ChemBERTa-zinc-base-v1) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForMaskedLM (6 layers, D=768; 122,112 HF downloads).",
  "mechanisms": [
    "RobertaForMaskedLM backbone (roberta)",
    "6 layers with D=768, 12 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 6,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 767,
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
        "title": "6 layers / 12 heads",
        "detail": "D=768 - RobertaForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ChemBERTa Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ChemBERTa Live Walkthrough",
    "focusSummary": "Traces ChemBERTa across Bidirectional Encoder (Post-LN / Classic) (6 layers, D=768).",
    "stageNarrations": {}
  }
})
