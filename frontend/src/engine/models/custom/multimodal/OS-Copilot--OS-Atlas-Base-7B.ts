import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "OS-Copilot/OS-Atlas-Base-7B",
  "archKey": "os_copilot_os_atlas_base_7b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P5",
  "displayName": "OS-Atlas-Base-7B",
  "paperOrFamily": "OS-Copilot - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "OS-Atlas-Base-7B (OS-Copilot/OS-Atlas-Base-7B) implements Spatial-Merger / Pixel-Unshuffle VLM via Qwen2VLForConditionalGeneration (28 layers, D=3584; 518 HF downloads).",
  "mechanisms": [
    "Qwen2VLForConditionalGeneration backbone (qwen2_vl)",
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
    "vocab": 152064,
    "contextLength": 32768
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "32,768 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 28 heads (4 KV)",
        "detail": "D=3584 - Qwen2VLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OS-Atlas-Base-7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "OS-Atlas-Base-7B Live Walkthrough",
    "focusSummary": "Traces OS-Atlas-Base-7B across Spatial-Merger / Pixel-Unshuffle VLM (28 layers, D=3584).",
    "stageNarrations": {}
  }
})
