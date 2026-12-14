import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mixedbread-ai/mxbai-embed-large-v1",
  "archKey": "mixedbread_ai_mxbai_embed_large_v1_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P1",
  "displayName": "mxbai Embed Large v1",
  "paperOrFamily": "mixedbread-ai - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "mxbai Embed Large v1 (mixedbread-ai/mxbai-embed-large-v1) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (24 layers, D=1024; 1,831,641 HF downloads).",
  "mechanisms": [
    "BertModel backbone (bert)",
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - BertModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "mxbai Embed Large v1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "mxbai Embed Large v1 Live Walkthrough",
    "focusSummary": "Traces mxbai Embed Large v1 across Bidirectional Encoder (Post-LN / Classic) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
