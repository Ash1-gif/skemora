import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "llava-hf/llava-1.5-7b-hf",
  "archKey": "llava_hf_llava_1_5_7b_hf_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P1",
  "displayName": "LLaVA 1.5 7B",
  "paperOrFamily": "llava-hf - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "LLaVA 1.5 7B (llava-hf/llava-1.5-7b-hf) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via LlavaForConditionalGeneration (24 layers, D=1024; 767,084 HF downloads).",
  "mechanisms": [
    "LlavaForConditionalGeneration backbone (llava)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)"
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
    "contextLength": 4096,
    "resolution": "336x336"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "336x336"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - LlavaForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "LLaVA 1.5 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "LLaVA 1.5 7B Live Walkthrough",
    "focusSummary": "Traces LLaVA 1.5 7B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
