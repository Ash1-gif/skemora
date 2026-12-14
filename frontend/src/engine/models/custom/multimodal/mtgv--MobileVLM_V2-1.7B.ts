import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mtgv/MobileVLM_V2-1.7B",
  "archKey": "mtgv_mobilevlm_v2_1_7b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P5",
  "displayName": "MobileVLM V2",
  "paperOrFamily": "mtgv - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "MobileVLM V2 (mtgv/MobileVLM_V2-1.7B) implements Spatial-Merger / Pixel-Unshuffle VLM via MobileLlamaForCausalLM (24 layers, D=2048; 146 HF downloads).",
  "mechanisms": [
    "MobileLlamaForCausalLM backbone (mobilevlm)",
    "24 layers with D=2048, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 24,
    "heads": 16,
    "kvHeads": 16,
    "intermediate": 5632,
    "vocab": 32000,
    "contextLength": 2048
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "2,048 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads (16 KV)",
        "detail": "D=2048 - MobileLlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "MobileVLM V2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "MobileVLM V2 Live Walkthrough",
    "focusSummary": "Traces MobileVLM V2 across Spatial-Merger / Pixel-Unshuffle VLM (24 layers, D=2048).",
    "stageNarrations": {}
  }
})
