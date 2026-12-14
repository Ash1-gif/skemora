import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "rednote-hilab/dots.ocr",
  "archKey": "rednote_hilab_dots_ocr_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "dots.ocr",
  "paperOrFamily": "rednote-hilab - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "dots.ocr (rednote-hilab/dots.ocr) implements Spatial-Merger / Pixel-Unshuffle VLM via DotsOCRForCausalLM (28 layers, D=1536; 64,578 HF downloads).",
  "mechanisms": [
    "DotsOCRForCausalLM backbone (dots_ocr)",
    "28 layers with D=1536, 12 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 1536,
    "layers": 28,
    "heads": 12,
    "kvHeads": 2,
    "intermediate": 8960,
    "vocab": 151936,
    "contextLength": 131072
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 12 heads (2 KV)",
        "detail": "D=1536 - DotsOCRForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "dots.ocr Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "dots.ocr Live Walkthrough",
    "focusSummary": "Traces dots.ocr across Spatial-Merger / Pixel-Unshuffle VLM (28 layers, D=1536).",
    "stageNarrations": {}
  }
})
