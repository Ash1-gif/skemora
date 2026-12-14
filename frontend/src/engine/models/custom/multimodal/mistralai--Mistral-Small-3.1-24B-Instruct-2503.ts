import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mistral-Small-3.1-24B-Instruct-2503",
  "archKey": "mistralai_mistral_small_3_1_24b_instruct_2503_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P2",
  "displayName": "Mistral Small 3.1 24B",
  "paperOrFamily": "mistralai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Mistral Small 3.1 24B (mistralai/Mistral-Small-3.1-24B-Instruct-2503) implements Spatial-Merger / Pixel-Unshuffle VLM via Mistral3ForConditionalGeneration (40 layers, D=5120; 186,640 HF downloads).",
  "mechanisms": [
    "Mistral3ForConditionalGeneration backbone (mistral3)",
    "40 layers with D=5120, 32 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 40,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 32768,
    "vocab": 131072,
    "contextLength": 131072,
    "resolution": "1540x1540"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "1540x1540"
      }
    ],
    "rightCallouts": [
      {
        "title": "40 layers / 32 heads (8 KV)",
        "detail": "D=5120 - Mistral3ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Mistral Small 3.1 24B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mistral Small 3.1 24B Live Walkthrough",
    "focusSummary": "Traces Mistral Small 3.1 24B across Spatial-Merger / Pixel-Unshuffle VLM (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
