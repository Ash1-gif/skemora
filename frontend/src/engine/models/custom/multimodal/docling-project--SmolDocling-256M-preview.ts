import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "docling-project/SmolDocling-256M-preview",
  "archKey": "docling_project_smoldocling_256m_preview_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "SmolDocling 256M",
  "paperOrFamily": "docling-project - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "SmolDocling 256M (docling-project/SmolDocling-256M-preview) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics3ForConditionalGeneration (30 layers, D=576; 25,890 HF downloads).",
  "mechanisms": [
    "Idefics3ForConditionalGeneration backbone (idefics3)",
    "30 layers with D=576, 9 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 576,
    "layers": 30,
    "heads": 9,
    "kvHeads": 3,
    "intermediate": 1536,
    "vocab": 49280,
    "contextLength": 8192,
    "resolution": "512x512"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "512x512"
      }
    ],
    "rightCallouts": [
      {
        "title": "30 layers / 9 heads (3 KV)",
        "detail": "D=576 - Idefics3ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SmolDocling 256M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SmolDocling 256M Live Walkthrough",
    "focusSummary": "Traces SmolDocling 256M across Spatial-Merger / Pixel-Unshuffle VLM (30 layers, D=576).",
    "stageNarrations": {}
  }
})
