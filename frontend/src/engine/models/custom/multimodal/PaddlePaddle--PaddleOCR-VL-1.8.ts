import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "PaddlePaddle/PaddleOCR-VL-1.8",
  "archKey": "paddlepaddle_paddleocr_vl_1_8_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "PaddleOCR-VL 1.8",
  "paperOrFamily": "PaddlePaddle - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "PaddleOCR-VL 1.8 (PaddlePaddle/PaddleOCR-VL-1.8) implements Spatial-Merger / Pixel-Unshuffle VLM via PaddleOCRVLForConditionalGeneration (18 layers, D=1024; 59,236 HF downloads).",
  "mechanisms": [
    "PaddleOCRVLForConditionalGeneration backbone (paddleocr_vl)",
    "18 layers with D=1024, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 18,
    "heads": 16,
    "kvHeads": 2,
    "intermediate": 3072,
    "vocab": 103424,
    "contextLength": 131072,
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
        "title": "18 layers / 16 heads (2 KV)",
        "detail": "D=1024 - PaddleOCRVLForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "PaddleOCR-VL 1.8 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "PaddleOCR-VL 1.8 Live Walkthrough",
    "focusSummary": "Traces PaddleOCR-VL 1.8 across Spatial-Merger / Pixel-Unshuffle VLM (18 layers, D=1024).",
    "stageNarrations": {}
  }
})
