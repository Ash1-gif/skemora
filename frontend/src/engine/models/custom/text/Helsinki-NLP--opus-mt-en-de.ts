import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Helsinki-NLP/opus-mt-en-de",
  "archKey": "helsinki_nlp_opus_mt_en_de_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P2",
  "displayName": "OPUS-MT EN-DE",
  "paperOrFamily": "Helsinki-NLP - Sequence-to-Sequence Encoder-Decoder",
  "summary": "OPUS-MT EN-DE (Helsinki-NLP/opus-mt-en-de) implements Sequence-to-Sequence Encoder-Decoder via MarianMTModel (6 layers, D=512; 290,019 HF downloads).",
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
    "vocab": 58101,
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
    "focusLabel": "OPUS-MT EN-DE Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OPUS-MT EN-DE Live Walkthrough",
    "focusSummary": "Traces OPUS-MT EN-DE across Sequence-to-Sequence Encoder-Decoder (6 layers, D=512).",
    "stageNarrations": {}
  }
})
