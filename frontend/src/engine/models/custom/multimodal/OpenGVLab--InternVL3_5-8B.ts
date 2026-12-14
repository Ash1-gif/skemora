import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "OpenGVLab/InternVL3_5-8B",
  "archKey": "opengvlab_internvl3_5_8b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "InternVL3.5-8B",
  "paperOrFamily": "OpenGVLab - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "InternVL3.5-8B (OpenGVLab/InternVL3_5-8B) implements Spatial-Merger / Pixel-Unshuffle VLM via InternVLChatModel (24 layers, D=1024; 261,664 HF downloads).",
  "mechanisms": [
    "InternVLChatModel backbone (internvl_chat)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "resolution": "448x448"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "448x448"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - InternVLChatModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "InternVL3.5-8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "InternVL3.5-8B Live Walkthrough",
    "focusSummary": "Traces InternVL3.5-8B across Spatial-Merger / Pixel-Unshuffle VLM (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
