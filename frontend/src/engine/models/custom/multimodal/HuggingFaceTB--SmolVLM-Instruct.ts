import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceTB/SmolVLM-Instruct",
  "archKey": "huggingfacetb_smolvlm_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "SmolVLM-Instruct",
  "paperOrFamily": "HuggingFaceTB - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "SmolVLM-Instruct (HuggingFaceTB/SmolVLM-Instruct) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics3ForConditionalGeneration (24 layers, D=2048; 15,860 HF downloads).",
  "mechanisms": [
    "Idefics3ForConditionalGeneration backbone (idefics3)",
    "24 layers with D=2048, 32 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 24,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 8192,
    "vocab": 49155,
    "contextLength": 16384,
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
        "title": "24 layers / 32 heads (32 KV)",
        "detail": "D=2048 - Idefics3ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SmolVLM-Instruct Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SmolVLM-Instruct Live Walkthrough",
    "focusSummary": "Traces SmolVLM-Instruct across Spatial-Merger / Pixel-Unshuffle VLM (24 layers, D=2048).",
    "stageNarrations": {}
  }
})
