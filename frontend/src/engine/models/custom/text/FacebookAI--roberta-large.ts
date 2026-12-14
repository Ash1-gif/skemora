import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "FacebookAI/roberta-large",
  "archKey": "facebookai_roberta_large_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "RoBERTa Large",
  "paperOrFamily": "FacebookAI - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "RoBERTa Large (FacebookAI/roberta-large) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForMaskedLM (24 layers, D=1024; 2,733,706 HF downloads).",
  "mechanisms": [
    "RobertaForMaskedLM backbone (roberta)",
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
    "vocab": 50265,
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
        "detail": "D=1024 - RobertaForMaskedLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "RoBERTa Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "RoBERTa Large Live Walkthrough",
    "focusSummary": "Traces RoBERTa Large across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
