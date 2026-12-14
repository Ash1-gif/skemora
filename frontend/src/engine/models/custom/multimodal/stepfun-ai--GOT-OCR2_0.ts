import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "stepfun-ai/GOT-OCR2_0",
  "archKey": "stepfun_ai_got_ocr2_0_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.spatial_merger_vlm",
  "priority": "P3",
  "displayName": "GOT-OCR 2.0",
  "paperOrFamily": "stepfun-ai - Spatial-Merger / Pixel-Unshuffle VLM",
  "summary": "GOT-OCR 2.0 (stepfun-ai/GOT-OCR2_0) implements Spatial-Merger / Pixel-Unshuffle VLM via GOTQwenForCausalLM (24 layers, D=1024; 106,650 HF downloads).",
  "mechanisms": [
    "GOTQwenForCausalLM backbone (GOT)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Spatial-Merger / Pixel-Unshuffle VLM"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "kvHeads": 16,
    "intermediate": 2816,
    "vocab": 151860,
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
        "title": "24 layers / 16 heads (16 KV)",
        "detail": "D=1024 - GOTQwenForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "GOT-OCR 2.0 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "GOT-OCR 2.0 Live Walkthrough",
    "focusSummary": "Traces GOT-OCR 2.0 across Spatial-Merger / Pixel-Unshuffle VLM (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
