import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/electra-base-discriminator",
  "archKey": "google_electra_base_discriminator_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P3",
  "displayName": "ELECTRA",
  "paperOrFamily": "google - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "ELECTRA (google/electra-base-discriminator) implements Bidirectional Encoder (Post-LN / Classic) via ElectraForPreTraining (12 layers, D=768; 70,149 HF downloads).",
  "mechanisms": [
    "ElectraForPreTraining backbone (electra)",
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
    "vocab": 30522,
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
        "detail": "D=768 - ElectraForPreTraining"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ELECTRA Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "ELECTRA Live Walkthrough",
    "focusSummary": "Traces ELECTRA across Bidirectional Encoder (Post-LN / Classic) (12 layers, D=768).",
    "stageNarrations": {}
  }
})
