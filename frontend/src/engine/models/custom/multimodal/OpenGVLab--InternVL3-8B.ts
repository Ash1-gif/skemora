import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "OpenGVLab/InternVL3-8B",
  "archKey": "opengvlab_internvl3_8b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "InternVL 2.5 / InternVL 3",
  "paperOrFamily": "OpenGVLab - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "InternVL 2.5 / InternVL 3 (OpenGVLab/InternVL3-8B) implements Spatial-Merger / Pixel-Unshuffle VLM via InternVLChatModel (24 layers, D=3584; 29,763 HF downloads).",
  "mechanisms": [
    "InternVLChatModel backbone (internvl_chat)",
    "24 layers with D=3584, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (2/8 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 3584,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "experts": 8,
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
        "detail": "D=3584 - InternVLChatModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "InternVL 2.5 / InternVL 3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "InternVL 2.5 / InternVL 3 Live Walkthrough",
    "focusSummary": "Traces InternVL 2.5 / InternVL 3 across Spatial-Merger / Pixel-Unshuffle VLM (24 layers, D=3584).",
    "stageNarrations": {}
  }
})
