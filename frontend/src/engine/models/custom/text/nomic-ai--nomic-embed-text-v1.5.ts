import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nomic-ai/nomic-embed-text-v1.5",
  "archKey": "nomic_ai_nomic_embed_text_v1_5_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_rope",
  "priority": "P0",
  "displayName": "Nomic Embed Text v1.5",
  "paperOrFamily": "nomic-ai - Bidirectional RoPE Encoder",
  "summary": "Nomic Embed Text v1.5 (nomic-ai/nomic-embed-text-v1.5) implements Bidirectional RoPE Encoder via NomicBertModel (12 layers, D=768; 8,758,468 HF downloads).",
  "mechanisms": [
    "NomicBertModel backbone (nomic_bert)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Bidirectional RoPE Encoder"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 30528,
    "contextLength": 2048
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "2,048 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - NomicBertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Nomic Embed Text v1.5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Nomic Embed Text v1.5 Live Walkthrough",
    "focusSummary": "Traces Nomic Embed Text v1.5 across Bidirectional RoPE Encoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
