import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "unsloth/gemma-3-4b-it-GGUF",
  "archKey": "unsloth_gemma_3_4b_it_gguf_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P2",
  "displayName": "gemma-3-4b-it-GGUF",
  "paperOrFamily": "unsloth - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "gemma-3-4b-it-GGUF (unsloth/gemma-3-4b-it-GGUF) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via Gemma3ForConditionalGeneration (34 layers, D=2560; 195,424 HF downloads).",
  "mechanisms": [
    "Gemma3ForConditionalGeneration backbone (gemma3)",
    "34 layers with D=2560, 8 heads",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)"
  ],
  "traits": [
    "attn.gqa"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 34,
    "heads": 8,
    "kvHeads": 4,
    "intermediate": 10240,
    "vocab": 262208,
    "contextLength": 131072,
    "resolution": "896x896"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "896x896"
      }
    ],
    "rightCallouts": [
      {
        "title": "34 layers / 8 heads (4 KV)",
        "detail": "D=2560 - Gemma3ForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "gemma-3-4b-it-GGUF Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "gemma-3-4b-it-GGUF Live Walkthrough",
    "focusSummary": "Traces gemma-3-4b-it-GGUF across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (34 layers, D=2560).",
    "stageNarrations": {}
  }
})
