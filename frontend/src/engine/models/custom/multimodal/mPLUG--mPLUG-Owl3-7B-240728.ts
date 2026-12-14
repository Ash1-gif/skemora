import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mPLUG/mPLUG-Owl3-7B-240728",
  "archKey": "mplug_mplug_owl3_7b_240728_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P5",
  "displayName": "mPLUG-Owl3",
  "paperOrFamily": "mPLUG - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "mPLUG-Owl3 (mPLUG/mPLUG-Owl3-7B-240728) implements Spatial-Merger / Pixel-Unshuffle VLM via mPLUGOwl3Model (28 layers, D=3584; 107 HF downloads).",
  "mechanisms": [
    "mPLUGOwl3Model backbone (mplugowl3)",
    "28 layers with D=3584, 28 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 3584,
    "layers": 28,
    "heads": 28,
    "kvHeads": 4,
    "intermediate": 18944,
    "vocab": 151851,
    "contextLength": 32768,
    "resolution": "384x384"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "384x384"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 28 heads (4 KV)",
        "detail": "D=3584 - mPLUGOwl3Model"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "mPLUG-Owl3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "mPLUG-Owl3 Live Walkthrough",
    "focusSummary": "Traces mPLUG-Owl3 across Spatial-Merger / Pixel-Unshuffle VLM (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
