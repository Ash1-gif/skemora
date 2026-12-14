import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "FacebookAI/xlm-roberta-large",
  "archKey": "facebookai_xlm_roberta_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "XLM-RoBERTa Large",
  "paperOrFamily": "FacebookAI - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "XLM-RoBERTa Large (FacebookAI/xlm-roberta-large) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForMaskedLM (24 layers, D=1024; 3,756,288 HF downloads).",
  "mechanisms": [
    "XLMRobertaForMaskedLM backbone (xlm-roberta)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - XLMRobertaForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "XLM-RoBERTa Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "XLM-RoBERTa Large Live Walkthrough",
    "focusSummary": "Traces XLM-RoBERTa Large across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
