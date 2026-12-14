import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceM4/idefics2-8b",
  "archKey": "huggingfacem4_idefics2_8b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P4",
  "displayName": "Idefics2 8B",
  "paperOrFamily": "HuggingFaceM4 - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Idefics2 8B (HuggingFaceM4/idefics2-8b) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics2ForConditionalGeneration (27 layers, D=1152; 3,801 HF downloads).",
  "mechanisms": [
    "Idefics2ForConditionalGeneration backbone (idefics2)",
    "27 layers with D=1152, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 1152,
    "layers": 27,
    "heads": 16,
    "intermediate": 4304,
    "vocab": 32003,
    "contextLength": 32768,
    "resolution": "980x980"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "980x980"
      }
    ],
    "rightCallouts": [
      {
        "title": "27 layers / 16 heads",
        "detail": "D=1152 - Idefics2ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Idefics2 8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Idefics2 8B Live Walkthrough",
    "focusSummary": "Traces Idefics2 8B across Spatial-Merger / Pixel-Unshuffle VLM (27 layers, D=1152).",
    "stageNarrations": {}
  }
})
