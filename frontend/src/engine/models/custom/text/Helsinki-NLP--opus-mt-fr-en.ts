import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Helsinki-NLP/opus-mt-fr-en",
  "archKey": "helsinki_nlp_opus_mt_fr_en_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P2",
  "displayName": "OPUS-MT FR-EN",
  "paperOrFamily": "Helsinki-NLP - Sequence-to-Sequence Encoder-Decoder",
  "summary": "OPUS-MT FR-EN (Helsinki-NLP/opus-mt-fr-en) implements Sequence-to-Sequence Encoder-Decoder via MarianMTModel (6 layers, D=512; 315,844 HF downloads).",
  "mechanisms": [
    "MarianMTModel backbone (marian)",
    "6 layers with D=512, 8 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 512,
    "layers": 6,
    "heads": 8,
    "intermediate": 2048,
    "vocab": 59514,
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
        "title": "6 layers / 8 heads",
        "detail": "D=512 - MarianMTModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OPUS-MT FR-EN Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OPUS-MT FR-EN Live Walkthrough",
    "focusSummary": "Traces OPUS-MT FR-EN across Sequence-to-Sequence Encoder-Decoder (6 layers, D=512).",
    "stageNarrations": {}
  }
})
