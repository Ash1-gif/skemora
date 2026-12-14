import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "LanguageBind/Video-LLaVA-7B-hf",
  "archKey": "languagebind_video_llava_7b_hf_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P4",
  "displayName": "Video-LLaVA",
  "paperOrFamily": "LanguageBind - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Video-LLaVA (LanguageBind/Video-LLaVA-7B-hf) implements Spatial-Merger / Pixel-Unshuffle VLM via VideoLlavaForConditionalGeneration (24 layers, D=1024; 8,676 HF downloads).",
  "mechanisms": [
    "VideoLlavaForConditionalGeneration backbone (video_llava)",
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
    "vocab": 32064,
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - VideoLlavaForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Video-LLaVA Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Video-LLaVA Live Walkthrough",
    "focusSummary": "Traces Video-LLaVA across Spatial-Merger / Pixel-Unshuffle VLM (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
