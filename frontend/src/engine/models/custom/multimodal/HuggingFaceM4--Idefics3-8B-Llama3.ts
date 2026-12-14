import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceM4/Idefics3-8B-Llama3",
  "archKey": "huggingfacem4_idefics3_8b_llama3_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "Idefics3 8B Llama3",
  "paperOrFamily": "HuggingFaceM4 - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Idefics3 8B Llama3 (HuggingFaceM4/Idefics3-8B-Llama3) implements Spatial-Merger / Pixel-Unshuffle VLM via Idefics3ForConditionalGeneration (32 layers, D=4096; 32,699 HF downloads).",
  "mechanisms": [
    "Idefics3ForConditionalGeneration backbone (idefics3)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 128259,
    "contextLength": 131072,
    "resolution": "364x364"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "364x364"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - Idefics3ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Idefics3 8B Llama3 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Idefics3 8B Llama3 Live Walkthrough",
    "focusSummary": "Traces Idefics3 8B Llama3 across Spatial-Merger / Pixel-Unshuffle VLM (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
