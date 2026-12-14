import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Salesforce/codet5p-220m",
  "archKey": "salesforce_codet5p_220m_arch",
  "family": "text",
  "subfamilyId": "text.encoder_decoder",
  "priority": "P4",
  "displayName": "codet5p-220m",
  "paperOrFamily": "Salesforce - Sequence-to-Sequence Encoder-Decoder",
  "summary": "codet5p-220m (Salesforce/codet5p-220m) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=768; 11,836 HF downloads).",
  "mechanisms": [
    "T5ForConditionalGeneration backbone (t5)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Sequence-to-Sequence Encoder-Decoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "vocab": 32100,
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
        "detail": "D=768 - T5ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "codet5p-220m Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "codet5p-220m Live Walkthrough",
    "focusSummary": "Traces codet5p-220m across Sequence-to-Sequence Encoder-Decoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
