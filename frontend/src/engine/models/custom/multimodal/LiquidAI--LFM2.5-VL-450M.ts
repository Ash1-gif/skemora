import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "LiquidAI/LFM2.5-VL-450M",
  "archKey": "liquidai_lfm2_5_vl_450m_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "LiquidAI LFM2.5-VL-450M",
  "paperOrFamily": "LiquidAI - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "LiquidAI LFM2.5-VL-450M (LiquidAI/LFM2.5-VL-450M) implements Spatial-Merger / Pixel-Unshuffle VLM via Lfm2VlForConditionalGeneration (16 layers, D=1024; 40,868 HF downloads).",
  "mechanisms": [
    "Lfm2VlForConditionalGeneration backbone (lfm2_vl)",
    "16 layers with D=1024, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 16,
    "heads": 16,
    "kvHeads": 8,
    "intermediate": 6656,
    "vocab": 65536,
    "contextLength": 128000
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "128,000 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "16 layers / 16 heads (8 KV)",
        "detail": "D=1024 - Lfm2VlForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "LiquidAI LFM2.5-VL-450M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "LiquidAI LFM2.5-VL-450M Live Walkthrough",
    "focusSummary": "Traces LiquidAI LFM2.5-VL-450M across Spatial-Merger / Pixel-Unshuffle VLM (16 layers, D=1024).",
    "stageNarrations": {}
  }
})
