import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/NV-Embed-v2",
  "archKey": "nvidia_nv_embed_v2_arch",
  "family": "text",
  "subfamilyId": "text.encoder_only_postln",
  "priority": "P2",
  "displayName": "NV-Embed-v2",
  "paperOrFamily": "nvidia - Bidirectional Encoder (Post-LN / Classic)",
  "summary": "NV-Embed-v2 (nvidia/NV-Embed-v2) implements Bidirectional Encoder (Post-LN / Classic) via NVEmbedModel (32 layers, D=4096; 222,318 HF downloads).",
  "mechanisms": [
    "NVEmbedModel backbone (nvembed)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Bidirectional Encoder (Post-LN / Classic)"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 32000,
    "contextLength": 32768
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "32,768 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - NVEmbedModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "NV-Embed-v2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "NV-Embed-v2 Live Walkthrough",
    "focusSummary": "Traces NV-Embed-v2 across Bidirectional Encoder (Post-LN / Classic) (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
