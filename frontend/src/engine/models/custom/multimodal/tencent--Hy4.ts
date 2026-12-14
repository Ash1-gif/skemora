import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tencent/Hy4",
  "archKey": "tencent_hy4_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P4",
  "displayName": "Tencent Hy4 770B-A49B",
  "paperOrFamily": "tencent - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "Tencent Hy4 770B-A49B (tencent/Hy4) implements Spatial-Merger / Pixel-Unshuffle VLM via HYV4VLForConditionalGeneration (78 layers, D=6144; 11,885 HF downloads).",
  "mechanisms": [
    "HYV4VLForConditionalGeneration backbone (hy_v4_vl)",
    "78 layers with D=6144, 64 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM",
    "Mixture-of-Experts routing (8/256 experts active)"
  ],
  "traits": [
    "attn.mla",
    "norm.qk_norm",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 6144,
    "layers": 78,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 18432,
    "vocab": 120832,
    "contextLength": 1048576,
    "experts": 256,
    "activeExperts": 8
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,048,576 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "78 layers / 64 heads (8 KV)",
        "detail": "D=6144 - HYV4VLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Tencent Hy4 770B-A49B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Tencent Hy4 770B-A49B Live Walkthrough",
    "focusSummary": "Traces Tencent Hy4 770B-A49B across Spatial-Merger / Pixel-Unshuffle VLM (78 layers, D=6144).",
    "stageNarrations": {}
  }
})
