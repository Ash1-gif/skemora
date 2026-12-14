import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nomic-ai/nomic-embed-text-v1",
  "archKey": "nomic_ai_nomic_embed_text_v1_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_rope",
  "priority": "P1",
  "displayName": "nomic-embed-text-v1",
  "paperOrFamily": "nomic-ai - Bidirectional RoPE Encoder",
  "summary": "nomic-embed-text-v1 (nomic-ai/nomic-embed-text-v1) implements Bidirectional RoPE Encoder via NomicBertModel (12 layers, D=768; 1,209,312 HF downloads).",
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
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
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
    "focusLabel": "nomic-embed-text-v1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "nomic-embed-text-v1 Live Walkthrough",
    "focusSummary": "Traces nomic-embed-text-v1 across Bidirectional RoPE Encoder (12 layers, D=768).",
    "stageNarrations": {}
  }
})
