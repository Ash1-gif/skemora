import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceTB/SmolVLM2-2.2B-Instruct",
  "archKey": "huggingfacetb_smolvlm2_2_2b_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P2",
  "displayName": "SmolVLM2-2.2B",
  "paperOrFamily": "HuggingFaceTB - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "SmolVLM2-2.2B (HuggingFaceTB/SmolVLM2-2.2B-Instruct) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via SmolVLMForConditionalGeneration (24 layers, D=2048; 193,794 HF downloads).",
  "mechanisms": [
    "SmolVLMForConditionalGeneration backbone (smolvlm)",
    "24 layers with D=2048",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 24,
    "intermediate": 8192,
    "vocab": 49280,
    "contextLength": 8192,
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
        "title": "24 layers",
        "detail": "D=2048 - SmolVLMForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SmolVLM2-2.2B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SmolVLM2-2.2B Live Walkthrough",
    "focusSummary": "Traces SmolVLM2-2.2B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (24 layers, D=2048).",
    "stageNarrations": {}
  }
})
