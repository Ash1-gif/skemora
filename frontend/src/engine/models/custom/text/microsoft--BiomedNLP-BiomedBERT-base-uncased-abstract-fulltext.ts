import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/BiomedNLP-BiomedBERT-base-uncased-abstract-fulltext",
  "archKey": "microsoft_biomednlp_biomedbert_base_uncased_abstract_fulltext_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "PubMedBERT",
  "paperOrFamily": "microsoft - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "PubMedBERT (microsoft/BiomedNLP-BiomedBERT-base-uncased-abstract-fulltext) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (12 layers, D=768; 1,950,031 HF downloads).",
  "mechanisms": [
    "BertForMaskedLM backbone (bert)",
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
    "vocab": 30522,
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
        "detail": "D=768 - BertForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "PubMedBERT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "PubMedBERT Live Walkthrough",
    "focusSummary": "Traces PubMedBERT across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
