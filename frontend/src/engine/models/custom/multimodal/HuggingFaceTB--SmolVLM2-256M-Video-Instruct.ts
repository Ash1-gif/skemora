import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HuggingFaceTB/SmolVLM2-256M-Video-Instruct",
  "archKey": "huggingfacetb_smolvlm2_256m_video_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P3",
  "displayName": "SmolVLM2-256M",
  "paperOrFamily": "HuggingFaceTB - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "SmolVLM2-256M (HuggingFaceTB/SmolVLM2-256M-Video-Instruct) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via SmolVLMForConditionalGeneration (30 layers, D=576; 45,086 HF downloads).",
  "mechanisms": [
    "SmolVLMForConditionalGeneration backbone (smolvlm)",
    "30 layers with D=576, 9 heads",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 576,
    "layers": 30,
    "heads": 9,
    "kvHeads": 3,
    "intermediate": 1536,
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
        "title": "30 layers / 9 heads (3 KV)",
        "detail": "D=576 - SmolVLMForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "SmolVLM2-256M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "SmolVLM2-256M Live Walkthrough",
    "focusSummary": "Traces SmolVLM2-256M across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (30 layers, D=576).",
    "stageNarrations": {}
  }
})
