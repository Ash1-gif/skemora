import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nomic-ai/nomic-embed-vision-v1.5",
  "archKey": "nomic_ai_nomic_embed_vision_v1_5_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_rope",
  "priority": "P3",
  "displayName": "Nomic Embed Vision v1.5",
  "paperOrFamily": "nomic-ai - Bidirectional RoPE Encoder",
  "summary": "Nomic Embed Vision v1.5 (nomic-ai/nomic-embed-vision-v1.5) implements Bidirectional RoPE Encoder via NomicVisionModel (12 layers, D=768; 94,647 HF downloads).",
  "mechanisms": [
    "NomicVisionModel backbone (nomic_bert)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Bidirectional RoPE Encoder"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 2048
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "NomicVisionModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - NomicVisionModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Nomic Embed Vision v1.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Nomic Embed Vision v1.5 Live Walkthrough",
    "focusSummary": "Traces Nomic Embed Vision v1.5 across Bidirectional RoPE Encoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
