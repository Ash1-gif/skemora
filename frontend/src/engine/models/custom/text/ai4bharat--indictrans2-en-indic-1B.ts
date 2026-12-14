import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ai4bharat/indictrans2-en-indic-1B",
  "archKey": "ai4bharat_indictrans2_en_indic_1b_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "indictrans2-en-indic-1B",
  "paperOrFamily": "ai4bharat - Sequence-to-Sequence Encoder-Decoder",
  "summary": "indictrans2-en-indic-1B (ai4bharat/indictrans2-en-indic-1B) implements Sequence-to-Sequence Encoder-Decoder via IndicTransForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 51,370 HF downloads).",
  "mechanisms": [
    "IndicTransForConditionalGeneration backbone (IndicTrans)",
    "3 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "IndicTransForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "Sequence-to-Sequence",
        "detail": "IndicTransForConditionalGenera"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "indictrans2-en-indic-1B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "indictrans2-en-indic-1B Live Walkthrough",
    "focusSummary": "Traces indictrans2-en-indic-1B across Sequence-to-Sequence Encoder-Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
