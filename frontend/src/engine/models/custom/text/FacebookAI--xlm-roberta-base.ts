import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "FacebookAI/xlm-roberta-base",
  "archKey": "facebookai_xlm_roberta_base_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P0",
  "displayName": "XLM-RoBERTa Base",
  "paperOrFamily": "FacebookAI - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "XLM-RoBERTa Base (FacebookAI/xlm-roberta-base) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForMaskedLM (12 layers, D=768; 7,640,401 HF downloads).",
  "mechanisms": [
    "XLMRobertaForMaskedLM backbone (xlm-roberta)",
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
    "vocab": 250002,
    "contextLength": 514
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "514 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - XLMRobertaForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "XLM-RoBERTa Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "XLM-RoBERTa Base Live Walkthrough",
    "focusSummary": "Traces XLM-RoBERTa Base across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
