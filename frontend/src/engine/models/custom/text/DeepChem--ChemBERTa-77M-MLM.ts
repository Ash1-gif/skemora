import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "DeepChem/ChemBERTa-77M-MLM",
  "archKey": "deepchem_chemberta_77m_mlm_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P3",
  "displayName": "ChemBERTa 77M MLM",
  "paperOrFamily": "DeepChem - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "ChemBERTa 77M MLM (DeepChem/ChemBERTa-77M-MLM) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForMaskedLM (3 layers, D=384; 37,028 HF downloads).",
  "mechanisms": [
    "RobertaForMaskedLM backbone (roberta)",
    "3 layers with D=384, 12 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 384,
    "layers": 3,
    "heads": 12,
    "intermediate": 464,
    "vocab": 600,
    "contextLength": 515
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "515 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "3 layers / 12 heads",
        "detail": "D=384 - RobertaForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ChemBERTa 77M MLM Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ChemBERTa 77M MLM Live Walkthrough",
    "focusSummary": "Traces ChemBERTa 77M MLM across Bidirectional Encoder (Post-LN / Classic) (3 layers, D=384).",
    "stageNarrations": {}
  }
})
