import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ai4bharat/indictrans2-en-indic-dist-200M",
  "archKey": "ai4bharat_indictrans2_en_indic_dist_200m_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P2",
  "displayName": "IndicTrans2 EN-Indic 200M",
  "paperOrFamily": "ai4bharat - Sequence-to-Sequence Encoder-Decoder",
  "summary": "IndicTrans2 EN-Indic 200M (ai4bharat/indictrans2-en-indic-dist-200M) implements Sequence-to-Sequence Encoder-Decoder via IndicTransForConditionalGeneration (3 architectural stages, multi-stage latent tensor pipeline; 339,879 HF downloads).",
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
    "focusLabel": "IndicTrans2 EN-Indic 200M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "IndicTrans2 EN-Indic 200M Live Walkthrough",
    "focusSummary": "Traces IndicTrans2 EN-Indic 200M across Sequence-to-Sequence Encoder-Decoder (3 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {}
  }
})
