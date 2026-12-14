import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "allenai/Molmo-7B-O-0924",
  "archKey": "allenai_molmo_7b_o_0924_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P5",
  "displayName": "Molmo 7B-O",
  "paperOrFamily": "allenai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Molmo 7B-O (allenai/Molmo-7B-O-0924) implements Spatial-Merger / Pixel-Unshuffle VLM via MolmoForCausalLM (32 layers, D=4096; 1,596 HF downloads).",
  "mechanisms": [
    "MolmoForCausalLM backbone (molmo)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.mha"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "intermediate": 22016,
    "vocab": 100278,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads",
        "detail": "D=4096 - MolmoForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Molmo 7B-O Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Molmo 7B-O Live Walkthrough",
    "focusSummary": "Traces Molmo 7B-O across Spatial-Merger / Pixel-Unshuffle VLM (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
