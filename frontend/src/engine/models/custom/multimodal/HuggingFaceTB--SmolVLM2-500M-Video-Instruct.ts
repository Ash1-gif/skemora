import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceTB/SmolVLM2-500M-Video-Instruct",
  "archKey": "huggingfacetb_smolvlm2_500m_video_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P1",
  "displayName": "SmolVLM2-500M",
  "paperOrFamily": "HuggingFaceTB - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "SmolVLM2-500M (HuggingFaceTB/SmolVLM2-500M-Video-Instruct) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via SmolVLMForConditionalGeneration (32 layers, D=960; 1,365,476 HF downloads).",
  "mechanisms": [
    "SmolVLMForConditionalGeneration backbone (smolvlm)",
    "32 layers with D=960, 15 heads",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 960,
    "layers": 32,
    "heads": 15,
    "kvHeads": 5,
    "intermediate": 2560,
    "vocab": 49280,
    "contextLength": 8192,
    "resolution": "512x512"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "512x512"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 15 heads (5 KV)",
        "detail": "D=960 - SmolVLMForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SmolVLM2-500M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SmolVLM2-500M Live Walkthrough",
    "focusSummary": "Traces SmolVLM2-500M across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (32 layers, D=960).",
    "stageNarrations": {}
  }
})
