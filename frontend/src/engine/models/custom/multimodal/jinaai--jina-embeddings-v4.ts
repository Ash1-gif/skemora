import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "jinaai/jina-embeddings-v4",
  "archKey": "jinaai_jina_embeddings_v4_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "Jina Embeddings v4",
  "paperOrFamily": "jinaai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Jina Embeddings v4 (jinaai/jina-embeddings-v4) implements Spatial-Merger / Pixel-Unshuffle VLM via JinaEmbeddingsV4Model (36 layers, D=2048; 176,297 HF downloads).",
  "mechanisms": [
    "JinaEmbeddingsV4Model backbone (spatial_merger_vlm)",
    "36 layers with D=2048, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 36,
    "heads": 16,
    "kvHeads": 2,
    "intermediate": 11008,
    "vocab": 151936,
    "contextLength": 128000
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "128,000 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "36 layers / 16 heads (2 KV)",
        "detail": "D=2048 - JinaEmbeddingsV4Model"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Jina Embeddings v4 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Jina Embeddings v4 Live Walkthrough",
    "focusSummary": "Traces Jina Embeddings v4 across Spatial-Merger / Pixel-Unshuffle VLM (36 layers, D=2048).",
    "stageNarrations": {}
  }
})
