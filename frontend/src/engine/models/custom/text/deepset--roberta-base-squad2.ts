import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepset/roberta-base-squad2",
  "archKey": "deepset_roberta_base_squad2_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "roberta-base-squad2",
  "paperOrFamily": "deepset - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "roberta-base-squad2 (deepset/roberta-base-squad2) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForQuestionAnswering (12 layers, D=768; 332,400 HF downloads).",
  "mechanisms": [
    "RobertaForQuestionAnswering backbone (roberta)",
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - RobertaForQuestionAnswering"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "roberta-base-squad2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "roberta-base-squad2 Live Walkthrough",
    "focusSummary": "Traces roberta-base-squad2 across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
