import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "CohereLabs/command-a-plus-05-2026-w4a4",
  "archKey": "coherelabs_command_a_plus_05_2026_w4a4_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P4",
  "displayName": "Command A+ 218B-A25B",
  "paperOrFamily": "CohereLabs - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "Command A+ 218B-A25B (CohereLabs/command-a-plus-05-2026-w4a4) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via Cohere2VisionForConditionalGeneration (32 layers, D=4096; 5,162 HF downloads).",
  "mechanisms": [
    "Cohere2VisionForConditionalGeneration backbone (cohere2_vision)",
    "32 layers with D=4096, 128 heads",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
    "Mixture-of-Experts routing (8/128 experts active)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.moe_shared_routed"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 128,
    "kvHeads": 8,
    "intermediate": 4096,
    "vocab": 262144,
    "contextLength": 200000,
    "experts": 128,
    "activeExperts": 8,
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
        "title": "32 layers / 128 heads (8 KV)",
        "detail": "D=4096 - Cohere2VisionForConditionalGeneration"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Command A+ 218B-A25B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Command A+ 218B-A25B Live Walkthrough",
    "focusSummary": "Traces Command A+ 218B-A25B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
