import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "luodian/OTTER-Image-MPT7B",
  "archKey": "luodian_otter_image_mpt7b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P5",
  "displayName": "Otter",
  "paperOrFamily": "luodian - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Otter (luodian/OTTER-Image-MPT7B) implements Spatial-Merger / Pixel-Unshuffle VLM via OtterForConditionalGeneration (24 layers, D=4096; 60 HF downloads).",
  "mechanisms": [
    "OtterForConditionalGeneration backbone (otter)",
    "24 layers with D=4096, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 50432,
    "contextLength": 2048,
    "resolution": "224x224"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "224x224"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=4096 - OtterForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Otter Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Otter Live Walkthrough",
    "focusSummary": "Traces Otter across Spatial-Merger / Pixel-Unshuffle VLM (24 layers, D=4096).",
    "stageNarrations": {}
  }
})
