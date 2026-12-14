import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "THUDM/cogvlm2-llama3-chat-19B",
  "archKey": "thudm_cogvlm2_llama3_chat_19b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.token_fusion_mlp",
  "priority": "P4",
  "displayName": "cogvlm2-llama3-chat-19B",
  "paperOrFamily": "THUDM - Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)",
  "summary": "cogvlm2-llama3-chat-19B (THUDM/cogvlm2-llama3-chat-19B) implements Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) via CogVLMForCausalLM (32 layers, D=4096; 6,813 HF downloads).",
  "mechanisms": [
    "CogVLMForCausalLM backbone (token_fusion_mlp)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3)"
  ],
  "traits": [
    "attn.mha",
    "ffn.swiglu"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "intermediate": 14336,
    "vocab": 128256,
    "contextLength": 8192,
    "resolution": "1344x1344"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "1344x1344"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads",
        "detail": "D=4096 - CogVLMForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "cogvlm2-llama3-chat-19B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": []
  },
  "liveExplanation": {
    "tourTitle": "cogvlm2-llama3-chat-19B Live Walkthrough",
    "focusSummary": "Traces cogvlm2-llama3-chat-19B across Token-Concat MLP VLM (LLaVA / PaliGemma / Gemma 3) (32 layers, D=4096).",
    "stageNarrations": {}
  }
})
