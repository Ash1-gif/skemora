import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Rostlab/prot_t5_xl_uniref50",
  "archKey": "rostlab_prot_t5_xl_uniref50_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "prot_t5_xl_uniref50",
  "paperOrFamily": "Rostlab - Sequence-to-Sequence Encoder-Decoder",
  "summary": "prot_t5_xl_uniref50 (Rostlab/prot_t5_xl_uniref50) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=1024; 105,933 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "24 layers with D=1024, 32 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 32,
    "vocab": 128,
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
        "title": "24 layers / 32 heads",
        "detail": "D=1024 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "prot_t5_xl_uniref50 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "prot_t5_xl_uniref50 Live Walkthrough",
    "focusSummary": "Traces prot_t5_xl_uniref50 across Sequence-to-Sequence Encoder-Decoder (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
