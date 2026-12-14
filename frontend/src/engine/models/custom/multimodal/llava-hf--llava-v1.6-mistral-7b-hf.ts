import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "llava-hf/llava-v1.6-mistral-7b-hf",
  "archKey": "llava_hf_llava_v1_6_mistral_7b_hf_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P2",
  "displayName": "LLaVA-NeXT (1.6) Mistral 7B",
  "paperOrFamily": "llava-hf - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "LLaVA-NeXT (1.6) Mistral 7B (llava-hf/llava-v1.6-mistral-7b-hf) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via LlavaNextForConditionalGeneration (24 layers, D=1024; 140,874 HF downloads).",
  "mechanisms": [
    "LlavaNextForConditionalGeneration backbone (llava_next)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 32064,
    "contextLength": 32768,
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
        "title": "24 layers / 16 heads (8 KV)",
        "detail": "D=1024 - LlavaNextForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "LLaVA-NeXT (1.6) Mistral 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "LLaVA-NeXT (1.6) Mistral 7B Live Walkthrough",
    "focusSummary": "Traces LLaVA-NeXT (1.6) Mistral 7B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (24 layers, D=1024).",
    "stageNarrations": {}
  }
})
