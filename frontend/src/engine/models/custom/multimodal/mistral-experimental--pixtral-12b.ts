import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistral-experimental/pixtral-12b",
  "archKey": "mistral_experimental_pixtral_12b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P3",
  "displayName": "Pixtral 12B",
  "paperOrFamily": "mistral-experimental - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "Pixtral 12B (mistral-experimental/pixtral-12b) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via LlavaForConditionalGeneration (40 layers, D=5120; 95,175 HF downloads).",
  "mechanisms": [
    "LlavaForConditionalGeneration backbone (llava)",
    "40 layers with D=5120",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 40,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 131072,
    "contextLength": 1024000,
    "resolution": "1024x1024"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "1024x1024"
      }
    ],
    "rightCallouts": [
      {
        "title": "40 layers (8 KV)",
        "detail": "D=5120 - LlavaForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Pixtral 12B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Pixtral 12B Live Walkthrough",
    "focusSummary": "Traces Pixtral 12B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (40 layers, D=5120).",
    "stageNarrations": {}
  }
})
