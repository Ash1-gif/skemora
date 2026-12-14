import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Helsinki-NLP/opus-mt-en-es",
  "archKey": "helsinki_nlp_opus_mt_en_es_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "opus-mt-en-es",
  "paperOrFamily": "Helsinki-NLP - Sequence-to-Sequence Encoder-Decoder",
  "summary": "opus-mt-en-es (Helsinki-NLP/opus-mt-en-es) implements Sequence-to-Sequence Encoder-Decoder via MarianMTModel (6 layers, D=512; 117,974 HF downloads).",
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
    "vocab": 65001,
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
    "focusLabel": "opus-mt-en-es Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "opus-mt-en-es Live Walkthrough",
    "focusSummary": "Traces opus-mt-en-es across Sequence-to-Sequence Encoder-Decoder (6 layers, D=512).",
    "stageNarrations": {}
  }
})
