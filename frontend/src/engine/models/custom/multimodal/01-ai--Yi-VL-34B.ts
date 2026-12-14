import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "01-ai/Yi-VL-34B",
  "archKey": "01_ai_yi_vl_34b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P5",
  "displayName": "Yi-VL 34B",
  "paperOrFamily": "01-ai - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "Yi-VL 34B (01-ai/Yi-VL-34B) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via LlavaLlamaForCausalLM (60 layers, D=7168; 581 HF downloads).",
  "mechanisms": [
    "LlavaLlamaForCausalLM backbone (llava)",
    "60 layers with D=7168, 56 heads",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)"
  ],
  "traits": [
    "attn.gqa",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 7168,
    "layers": 60,
    "heads": 56,
    "kvHeads": 8,
    "intermediate": 20480,
    "vocab": 64000,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "60 layers / 56 heads (8 KV)",
        "detail": "D=7168 - LlavaLlamaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Yi-VL 34B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "Yi-VL 34B Live Walkthrough",
    "focusSummary": "Traces Yi-VL 34B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (60 layers, D=7168).",
    "stageNarrations": {}
  }
})
