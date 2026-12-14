import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Helsinki-NLP/opus-mt-zh-en",
  "archKey": "helsinki_nlp_opus_mt_zh_en_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P3",
  "displayName": "OPUS-MT ZH-EN",
  "paperOrFamily": "Helsinki-NLP - Sequence-to-Sequence Encoder-Decoder",
  "summary": "OPUS-MT ZH-EN (Helsinki-NLP/opus-mt-zh-en) implements Sequence-to-Sequence Encoder-Decoder via MarianMTModel (6 layers, D=512; 111,642 HF downloads).",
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
    "focusLabel": "OPUS-MT ZH-EN Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OPUS-MT ZH-EN Live Walkthrough",
    "focusSummary": "Traces OPUS-MT ZH-EN across Sequence-to-Sequence Encoder-Decoder (6 layers, D=512).",
    "stageNarrations": {}
  }
})
