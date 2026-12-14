import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "llava-hf/llava-onevision-qwen2-7b-ov-hf",
  "archKey": "llava_hf_llava_onevision_qwen2_7b_ov_hf_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "LLaVA-OneVision 7B",
  "paperOrFamily": "llava-hf - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "LLaVA-OneVision 7B (llava-hf/llava-onevision-qwen2-7b-ov-hf) implements Spatial-Merger / Pixel-Unshuffle VLM via LlavaOnevisionForConditionalGeneration (28 layers, D=3584; 43,255 HF downloads).",
  "mechanisms": [
    "LlavaOnevisionForConditionalGeneration backbone (llava_onevision)",
    "28 layers with D=3584, 28 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 3584,
    "layers": 28,
    "heads": 28,
    "kvHeads": 4,
    "intermediate": 18944,
    "vocab": 152128,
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
        "detail": "D=3584 - LlavaOnevisionForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "LLaVA-OneVision 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "LLaVA-OneVision 7B Live Walkthrough",
    "focusSummary": "Traces LLaVA-OneVision 7B across Spatial-Merger / Pixel-Unshuffle VLM (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
