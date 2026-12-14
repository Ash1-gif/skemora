import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mistral-Small-4-119B-2603",
  "archKey": "mistralai_mistral_small_4_119b_2603_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "Mistral Small 4",
  "paperOrFamily": "mistralai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Mistral Small 4 (mistralai/Mistral-Small-4-119B-2603) implements Spatial-Merger / Pixel-Unshuffle VLM via Mistral3ForConditionalGeneration (36 layers, D=4096; 45,989 HF downloads).",
  "mechanisms": [
    "Mistral3ForConditionalGeneration backbone (mistral3)",
    "36 layers with D=4096, 32 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (4/128 experts active)"
  ],
  "traits": [
    "attn.mha",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 36,
    "heads": 32,
    "kvHeads": 32,
    "intermediate": 12288,
    "vocab": 131072,
    "contextLength": 1048576,
    "experts": 128,
    "activeExperts": 4,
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
        "title": "36 layers / 32 heads (32 KV)",
        "detail": "D=4096 - Mistral3ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Mistral Small 4 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Mistral Small 4 Live Walkthrough",
    "focusSummary": "Traces Mistral Small 4 across Spatial-Merger / Pixel-Unshuffle VLM (36 layers, D=4096).",
    "stageNarrations": {}
  }
})
